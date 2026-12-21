jest.mock('@platform/logging', () => ({ error: jest.fn(), warn: jest.fn(), info: jest.fn() }));
jest.mock('@platform/database', () => ({
  sequelize: { transaction: jest.fn() },
}));
jest.mock('@platform/events', () => ({
  publish: jest.fn(),
  DOMAIN_EVENTS: { REVIEW_CREATED: 'review.created' },
}));
jest.mock('@modules/booking', () => ({
  getCompletedBookingForReview: jest.fn(),
}));
jest.mock('@modules/media', () => ({
  image: {
    uploadImage: jest.fn(),
    deleteImage: jest.fn(),
  },
  removeObject: jest.fn(),
}));
jest.mock('@modules/notification', () => ({
  recordDomainEvent: jest.fn(),
}));
jest.mock('@modules/review/repositories/review.repository', () => ({
  findByBookingId: jest.fn(),
  create: jest.fn(),
}));
jest.mock('@modules/review/repositories/review-media.repository', () => ({
  createManyForReview: jest.fn(),
}));

const { sequelize } = require('@platform/database');
const { publish } = require('@platform/events');
const bookingModule = require('@modules/booking');
const mediaModule = require('@modules/media');
const notificationModule = require('@modules/notification');
const reviewRepository = require('@modules/review/repositories/review.repository');
const reviewMediaRepository = require('@modules/review/repositories/review-media.repository');
const { createReview } = require('@modules/review/services/createReview');

function photo(name = 'stay.jpg') {
  return {
    buffer: Buffer.from('image-bytes'),
    originalname: name,
    mimetype: 'image/jpeg',
  };
}

const basePayload = {
  hotelId: 'hotel-1',
  bookingCode: 'BOOK123',
  ratings: { overall: 9, cleanliness: 8, location: 9, service: 10, value: 8 },
  comment: 'Lovely stay',
};

describe('review/services/createReview', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    sequelize.transaction.mockImplementation(async (callback) => callback('txn'));
    bookingModule.getCompletedBookingForReview.mockResolvedValue({ id: 'booking-1' });
    reviewRepository.findByBookingId.mockResolvedValue(null);
    reviewRepository.create.mockImplementation(async (data) => ({
      id: data.id,
      status: data.status,
    }));
    reviewMediaRepository.createManyForReview.mockResolvedValue([]);
    mediaModule.image.uploadImage.mockImplementation(async (entityType, entityId, file) => ({
      id: `image-${file.originalname}`,
      url: `review/${entityId}/${file.originalname}`,
    }));
    mediaModule.image.deleteImage.mockResolvedValue({});
    mediaModule.removeObject.mockResolvedValue(undefined);
    publish.mockResolvedValue(undefined);
    notificationModule.recordDomainEvent.mockResolvedValue({});
  });

  it('creates a text-only review without touching media', async () => {
    reviewRepository.create.mockImplementationOnce(async () => ({
      id: 'review-1',
      status: 'published',
    }));

    const result = await createReview('user-1', basePayload);

    expect(reviewRepository.create).toHaveBeenCalledWith({
      userId: 'user-1',
      hotelId: 'hotel-1',
      bookingId: 'booking-1',
      ratings: basePayload.ratings,
      title: null,
      comment: 'Lovely stay',
      status: 'published',
      isVerified: true,
    });
    expect(reviewMediaRepository.createManyForReview).not.toHaveBeenCalled();
    expect(mediaModule.image.uploadImage).not.toHaveBeenCalled();
    expect(result).toEqual({
      reviewId: 'review-1',
      status: 'published',
      media: [],
    });
    expect(publish).toHaveBeenCalledWith('review.created', {
      reviewId: 'review-1',
      hotelId: 'hotel-1',
      userId: 'user-1',
    });
  });

  it('uploads photos and links them to the review in the same transaction', async () => {
    reviewMediaRepository.createManyForReview.mockImplementation(async (reviewId, items) =>
      items.map((item, index) => ({
        id: `media-${index}`,
        review_id: reviewId,
        media_type: 'image',
        url: item.objectKey,
        thumbnail_url: item.objectKey,
        display_order: item.displayOrder,
      }))
    );

    const result = await createReview('user-1', basePayload, {
      files: [photo('a.jpg'), photo('b.jpg')],
    });

    const reviewId = reviewRepository.create.mock.calls[0][0].id;
    expect(mediaModule.image.uploadImage).toHaveBeenNthCalledWith(
      1,
      'review',
      reviewId,
      expect.objectContaining({ originalname: 'a.jpg' }),
      false
    );
    expect(mediaModule.image.uploadImage).toHaveBeenNthCalledWith(
      2,
      'review',
      reviewId,
      expect.objectContaining({ originalname: 'b.jpg' }),
      false
    );
    expect(reviewMediaRepository.createManyForReview).toHaveBeenCalledWith(
      reviewId,
      [
        { objectKey: `review/${reviewId}/a.jpg`, displayOrder: 0 },
        { objectKey: `review/${reviewId}/b.jpg`, displayOrder: 1 },
      ],
      { transaction: 'txn' }
    );
    expect(result.media).toEqual([
      {
        id: 'media-0',
        media_type: 'image',
        url: `review/${reviewId}/a.jpg`,
        thumbnail_url: `review/${reviewId}/a.jpg`,
        display_order: 0,
      },
      {
        id: 'media-1',
        media_type: 'image',
        url: `review/${reviewId}/b.jpg`,
        thumbnail_url: `review/${reviewId}/b.jpg`,
        display_order: 1,
      },
    ]);
  });

  it('removes uploaded objects and image rows when the review transaction fails', async () => {
    reviewRepository.create.mockRejectedValueOnce(new Error('db down'));

    await expect(createReview('user-1', basePayload, { files: [photo('a.jpg')] })).rejects.toThrow(
      'db down'
    );

    expect(mediaModule.removeObject).toHaveBeenCalledWith(
      expect.stringMatching(/^review\/[0-9a-f-]+\/a\.jpg$/)
    );
    expect(mediaModule.image.deleteImage).toHaveBeenCalledWith('image-a.jpg');
  });

  it('rejects more than the maximum number of photos before checking eligibility', async () => {
    const files = Array.from({ length: 6 }, (_, index) => photo(`${index}.jpg`));

    await expect(createReview('user-1', basePayload, { files })).rejects.toMatchObject({
      statusCode: 400,
      code: 'TOO_MANY_REVIEW_MEDIA',
    });
    expect(bookingModule.getCompletedBookingForReview).not.toHaveBeenCalled();
  });

  it('rejects empty and oversized photos', async () => {
    await expect(
      createReview('user-1', basePayload, {
        files: [{ buffer: Buffer.alloc(0), originalname: 'empty.jpg', mimetype: 'image/jpeg' }],
      })
    ).rejects.toMatchObject({ statusCode: 400, code: 'INVALID_REVIEW_MEDIA' });

    await expect(
      createReview('user-1', basePayload, {
        files: [
          {
            buffer: Buffer.alloc(10 * 1024 * 1024 + 1),
            originalname: 'large.jpg',
            mimetype: 'image/jpeg',
          },
        ],
      })
    ).rejects.toMatchObject({ statusCode: 400, code: 'REVIEW_MEDIA_TOO_LARGE' });
  });
});
