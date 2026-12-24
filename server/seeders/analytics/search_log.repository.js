const logger = require('@platform/logging');
const { v4: uuidv4 } = require('uuid');
const db = require('@platform/database');

const DAY_MS = 24 * 60 * 60 * 1000;

/** Convert an optional search timestamp to a valid Date, returning null for invalid input. */
function toDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Convert an optional search date to YYYY-MM-DD, returning null when it cannot be parsed. */
function toDateOnly(value) {
  const date = toDate(value);
  return date ? date.toISOString().slice(0, 10) : null;
}

/** Return a copy of the date normalized to midnight UTC. */
function toStartOfDay(date) {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

/** Calculate the non-negative number of nights between the check-in and check-out dates. */
function calculateNights(checkInDate, checkOutDate) {
  if (!checkInDate || !checkOutDate) return 0;
  return Math.max(0, Math.round((toStartOfDay(checkOutDate) - toStartOfDay(checkInDate)) / DAY_MS));
}

/** Convert the value with Number, returning null when the result is not finite. */
function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Map synthetic search parameters into normalized database columns and derived stay fields. */
function buildRow(searchData) {
  const {
    destinationId,
    destinationType,
    userId,
    latitude,
    longitude,
    radius,
    checkInDate,
    checkOutDate,
    adults,
    children = 0,
    rooms,
    searchTime = new Date(),
  } = searchData;

  const checkIn = toDate(checkInDate);
  const checkOut = toDate(checkOutDate);
  const now = new Date();

  return {
    search_id: uuidv4(),
    user_id: userId || null,
    destination_id: destinationId || null,
    destination_type: destinationType || '',
    latitude: toNumberOrNull(latitude),
    longitude: toNumberOrNull(longitude),
    radius: toNumberOrNull(radius),
    search_time: toDate(searchTime) || now,
    adults,
    children,
    rooms,
    check_in_date: toDateOnly(checkIn),
    check_out_date: toDateOnly(checkOut),
    nights: calculateNights(checkIn, checkOut),
    is_deleted: false,
    created_at: now,
    updated_at: now,
  };
}

class SearchLogRepository {
  /** Insert one synthetic search log through the batch path and return its generated ID. */
  async createSearchLog(searchData) {
    const rows = await this.createSearchLogs([searchData]);
    return rows.inserted_count > 0 ? { search_id: rows.search_ids[0] } : null;
  }

  /** Bulk-insert synthetic search logs and return the insertion count and generated search IDs. */
  async createSearchLogs(searchLogs) {
    if (!Array.isArray(searchLogs) || searchLogs.length === 0) {
      return { inserted_count: 0, search_ids: [] };
    }

    const rows = searchLogs.map(buildRow);

    try {
      const created = await db.analytics_search_logs.bulkCreate(rows, {
        ignoreDuplicates: true,
      });
      logger.info({ count: created.length }, 'Search logs created in MySQL');
      return { inserted_count: created.length, search_ids: rows.map((row) => row.search_id) };
    } catch (error) {
      logger.error(
        { error: error.message, stack: error.stack, rowCount: rows.length },
        `Failed to create search logs in MySQL: ${error.message}`
      );
      throw error;
    }
  }

  /** Truncate all synthetic search analytics rows before a replacement seed run. */
  async clear() {
    await db.analytics_search_logs.destroy({ where: {}, truncate: true });
  }
}

module.exports = new SearchLogRepository();
