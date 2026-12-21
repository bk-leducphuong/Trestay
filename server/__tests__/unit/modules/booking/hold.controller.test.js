const holdController = require('@modules/booking/hold.controller');
const holdService = require('@modules/booking/services/hold.service');
const holdExpiryQueue = require('@modules/booking/jobs/holdExpiry.queue');
const ApiError = require('@shared/ApiError');

const {
  createMockCreateHoldPayload,
  createMockCreateHoldResponse,
  createMockReleaseHoldResponse,
  createMockHoldRecord,
} = require('../../../fixtures/hold.fixtures');

jest.mock('@modules/booking/services/hold.service', () => ({
  createHold: jest.fn(),
  getActiveHoldsByUser: jest.fn(),
  getHold: jest.fn(),
  releaseHold: jest.fn(),
}));
jest.mock('@modules/booking/jobs/holdExpiry.queue', () => ({
  scheduleHoldExpiry: jest.fn().mockResolvedValue({}),
}));
jest.mock('@platform/logging', () => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
}));

describe('HoldController', () => {
  let req, res, next;

  beforeEach(() => {
    jest.clearAllMocks();
    holdExpiryQueue.scheduleHoldExpiry.mockResolvedValue({});
    req = global.testUtils.mockRequest();
    res = global.testUtils.mockResponse();
    next = global.testUtils.mockNext();
  });

  describe('createHold', () => {
    it('should return 201 and hold data when createHold succeeds', async () => {
      const userId = 'user-uuid-123';
      req.session = { user: { user_id: userId } };
      req.body = createMockCreateHoldPayload();
      const mockResponse = createMockCreateHoldResponse();

      holdService.createHold.mockResolvedValue(mockResponse);

      await holdController.createHold(req, res, next);

      expect(holdService.createHold).toHaveBeenCalledWith({
        userId,
        hotelId: req.body.hotelId,
        checkInDate: req.body.checkInDate,
        checkOutDate: req.body.checkOutDate,
        numberOfGuests: req.body.numberOfGuests ?? 1,
        rooms: req.body.rooms,
        currency: req.body.currency,
      });
      expect(holdExpiryQueue.scheduleHoldExpiry).toHaveBeenCalledWith(
        mockResponse.holdId,
        mockResponse.expiresAt
      );
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        data: mockResponse,
      });
      expect(next).not.toHaveBeenCalled();
    });

    it('still returns the created hold when scheduling its expiry fails', async () => {
      req.session = { user: { user_id: 'user-uuid-123' } };
      req.body = createMockCreateHoldPayload();
      const mockResponse = createMockCreateHoldResponse();
      holdService.createHold.mockResolvedValue(mockResponse);
      holdExpiryQueue.scheduleHoldExpiry.mockRejectedValueOnce(new Error('redis unavailable'));

      await holdController.createHold(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ data: mockResponse });
    });
  });

  describe('getMyHolds', () => {
    it('should return 200 and list of holds for authenticated user', async () => {
      const userId = 'user-uuid-123';
      req.session = { user: { user_id: userId } };
      const mockHolds = [{ ...createMockHoldRecord(), totalPrice: 199.99, expiresAt: new Date() }];

      holdService.getActiveHoldsByUser.mockResolvedValue(mockHolds);

      await holdController.getMyHolds(req, res, next);

      expect(holdService.getActiveHoldsByUser).toHaveBeenCalledWith(userId);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        data: mockHolds,
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('getHoldById', () => {
    it('should return 200 and hold when user is owner', async () => {
      const userId = 'user-uuid-123';
      const holdId = 'hold-uuid-456';
      req.session = { user: { user_id: userId } };
      req.params = { holdId };
      const mockHold = {
        ...createMockHoldRecord({ id: holdId, user_id: userId }),
        totalPrice: 299.99,
        isExpired: false,
      };

      holdService.getHold.mockResolvedValue(mockHold);

      await holdController.getHoldById(req, res, next);

      expect(holdService.getHold).toHaveBeenCalledWith(holdId, userId);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        data: mockHold,
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('releaseHold', () => {
    it('should return 200 and release result when user is owner', async () => {
      const userId = 'user-uuid-123';
      const holdId = 'hold-uuid-456';
      req.session = { user: { user_id: userId } };
      req.params = { holdId };
      const mockResponse = createMockReleaseHoldResponse({ holdId, status: 'released' });

      holdService.releaseHold.mockResolvedValue(mockResponse);

      await holdController.releaseHold(req, res, next);

      expect(holdService.releaseHold).toHaveBeenCalledWith(holdId, userId, 'released');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        data: mockResponse,
      });
      expect(next).not.toHaveBeenCalled();
    });

    it('propagates service errors so the error middleware can handle them', async () => {
      const userId = 'user-uuid-123';
      req.session = { user: { user_id: userId } };
      req.params = { holdId: 'hold-123' };
      const error = new ApiError(404, 'HOLD_NOT_FOUND', 'Hold not found');

      holdService.releaseHold.mockRejectedValue(error);

      // Express 5 forwards rejected handler promises to the error middleware;
      // the controller no longer needs (nor uses) an asyncHandler wrapper.
      await expect(holdController.releaseHold(req, res, next)).rejects.toBe(error);
      expect(next).not.toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });
  });
});
