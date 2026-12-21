const express = require('express');
const request = require('supertest');

jest.mock('@platform/auth/auth.middleware', () => ({
  authenticate: (req, res, next) => {
    req.user = { id: 'user-1' };
    next();
  },
  optionalAuthenticate: (req, res, next) => next(),
}));
jest.mock('@modules/review/guest.controller', () => {
  const ok = (req, res) => res.status(200).json({ ok: true });
  return {
    getHotelReviews: ok,
    getUserReviews: ok,
    validateReview: ok,
    checkReview: ok,
    postReview: (req, res) =>
      res.status(201).json({
        body: req.body,
        files: (req.files || []).map((file) => ({
          originalname: file.originalname,
          mimetype: file.mimetype,
          buffer: file.buffer.toString(),
        })),
      }),
    putReviewVote: ok,
    deleteReviewVote: ok,
  };
});

const errorMiddleware = require('@platform/http/error.middleware');
const reviewRoutes = require('@modules/review/guest.routes');

const buildApp = () => {
  const app = express();
  app.use(express.json());
  app.use('/reviews', reviewRoutes);
  app.use(errorMiddleware);
  return app;
};

const basePayload = {
  hotelId: '01a13069-75ce-7aa6-9f63-d071e321ab8f',
  bookingCode: 'BOOK123',
  ratings: { overall: 9, cleanliness: 8, location: 9, service: 10, value: 8 },
  comment: 'Lovely stay',
};

describe('review guest routes', () => {
  it('keeps accepting plain JSON review submissions', async () => {
    const res = await request(buildApp()).post('/reviews').send(basePayload);

    expect(res.status).toBe(201);
    expect(res.body.body).toEqual(basePayload);
    expect(res.body.files).toEqual([]);
  });

  it('accepts multipart review submissions with photos and parses ratings JSON', async () => {
    const res = await request(buildApp())
      .post('/reviews')
      .field('hotelId', basePayload.hotelId)
      .field('bookingCode', basePayload.bookingCode)
      .field('ratings', JSON.stringify(basePayload.ratings))
      .field('comment', basePayload.comment)
      .attach('images', Buffer.from('image-bytes'), {
        filename: 'stay.jpg',
        contentType: 'image/jpeg',
      });

    expect(res.status).toBe(201);
    expect(res.body.body).toEqual(basePayload);
    expect(res.body.files).toEqual([
      { originalname: 'stay.jpg', mimetype: 'image/jpeg', buffer: 'image-bytes' },
    ]);
  });

  it('rejects multipart submissions with invalid ratings JSON', async () => {
    const res = await request(buildApp())
      .post('/reviews')
      .field('hotelId', basePayload.hotelId)
      .field('bookingCode', basePayload.bookingCode)
      .field('ratings', '{invalid')
      .field('comment', basePayload.comment);

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
