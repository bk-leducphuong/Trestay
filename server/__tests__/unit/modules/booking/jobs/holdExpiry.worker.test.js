jest.mock('bullmq', () => ({ Worker: jest.fn() }));
jest.mock('@platform/queues', () => ({ workerOptions: {} }));
jest.mock('@platform/logging', () => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
}));
jest.mock('@platform/realtime/publisher', () => ({ toUser: jest.fn() }));
jest.mock('@modules/booking/services/hold.service', () => ({
  releaseExpiredHolds: jest.fn(),
  expireHoldIfDue: jest.fn(),
}));

const { toUser } = require('@platform/realtime/publisher');
const holdService = require('@modules/booking/services/hold.service');
const { processHoldExpiryJob } = require('@modules/booking/jobs/holdExpiry.worker');

describe('booking/jobs/holdExpiry.worker', () => {
  beforeEach(() => {
    toUser.mockResolvedValue({ published: true, transport: 'test' });
    holdService.releaseExpiredHolds.mockResolvedValue({ expiredHolds: [] });
  });

  it('publishes hold:expired once per expired hold with a user', async () => {
    holdService.releaseExpiredHolds.mockResolvedValue({
      expiredHolds: [
        {
          holdId: 'h1',
          userId: 'u1',
          hotelId: 9,
          checkInDate: '2026-01-01',
          checkOutDate: '2026-01-02',
          expiredAt: '2025-12-31T23:00:00.000Z',
        },
        { holdId: 'h2', userId: null },
      ],
    });

    await processHoldExpiryJob({ name: 'scan-expired-holds' });

    expect(toUser).toHaveBeenCalledTimes(1);
    expect(toUser).toHaveBeenCalledWith(
      'u1',
      'hold:expired',
      expect.objectContaining({
        type: 'hold:expired',
        holdId: 'h1',
        userId: 'u1',
        hotelId: 9,
      }),
      { eventId: 'hold-expired-h1' }
    );
  });

  it('expires and publishes a single hold at its scheduled deadline', async () => {
    holdService.expireHoldIfDue.mockResolvedValue({
      holdId: 'h3',
      userId: 'u3',
      hotelId: 7,
      checkInDate: '2026-02-01',
      checkOutDate: '2026-02-03',
      expiredAt: '2026-01-31T23:00:00.000Z',
    });

    const result = await processHoldExpiryJob({ name: 'expire-hold', data: { holdId: 'h3' } });

    expect(holdService.expireHoldIfDue).toHaveBeenCalledWith('h3');
    expect(holdService.releaseExpiredHolds).not.toHaveBeenCalled();
    expect(toUser).toHaveBeenCalledWith(
      'u3',
      'hold:expired',
      expect.objectContaining({ holdId: 'h3', type: 'hold:expired' }),
      { eventId: 'hold-expired-h3' }
    );
    expect(result).toEqual(expect.objectContaining({ holdId: 'h3' }));
  });

  it('does nothing when the hold is already expired or released', async () => {
    holdService.expireHoldIfDue.mockResolvedValue(null);

    await processHoldExpiryJob({ name: 'expire-hold', data: { holdId: 'h4' } });

    expect(toUser).not.toHaveBeenCalled();
  });

  it('rejects an unknown job name', async () => {
    await expect(processHoldExpiryJob({ name: 'unknown' })).rejects.toThrow(
      'Unknown hold expiry job: unknown'
    );
  });
});
