const { hotel_rating_summaries: HotelRatingSummaries } = require('@platform/database');

/**
 * Rating summary repository - the projection table owned by the review module.
 */
class RatingSummaryRepository {
  /**
   * Load matching rating summary records by hotel ID. Forward query options such as the
   * caller’s transaction.
   */
  async findByHotelId(hotelId, options = {}) {
    return await HotelRatingSummaries.findOne({
      where: { hotel_id: hotelId },
      ...options,
    });
  }

  /**
   * Insert or update the matching rating summary record. Forward query options such as the
   * caller’s transaction.
   */
  async upsert(hotelId, summary, options = {}) {
    const existing = await HotelRatingSummaries.findOne({
      where: { hotel_id: hotelId },
      ...options,
    });

    if (existing) {
      await existing.update(summary, options);
      return existing;
    }

    return await HotelRatingSummaries.create({ hotel_id: hotelId, ...summary }, options);
  }
}

module.exports = new RatingSummaryRepository();
