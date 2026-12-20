/**
 * Reservation calendar (room x date timeline) helpers — pure, unit-testable.
 *
 * Bookings follow the half-open stay rule used by the server:
 * a booking occupies nights where `check_in_date <= night < check_out_date`.
 * The checkout day itself is free for the next arrival.
 */

const DAY_MS = 86_400_000;

export interface CalendarDay {
  date: string;
  day: number;
  /** 0 = Monday … 6 = Sunday (matches WEEKDAY_KEYS). */
  weekday: number;
  isWeekend: boolean;
}

export interface TimelineRoom {
  id: string;
  room_name?: string | null;
  quantity?: number | null;
}

export interface TimelineBooking {
  id: string;
  booking_code?: string | null;
  status: string;
  check_in_date: string;
  check_out_date: string;
  room_id?: string | null;
  quantity?: number | null;
  buyer?: {
    id?: string;
    first_name?: string | null;
    last_name?: string | null;
    email?: string | null;
  } | null;
  guest_details?: Record<string, unknown> | null;
}

export interface CalendarBar<T extends TimelineBooking = TimelineBooking> {
  booking: T;
  /** First night index of the month (0-based, inclusive). */
  startIndex: number;
  /** Last night index of the month (0-based, exclusive). */
  endIndex: number;
  /** Number of nights/night-cells covered. */
  span: number;
  /** Vertical lane inside the room row (overlapping bookings stack). */
  lane: number;
}

export interface CalendarRoomRow<T extends TimelineBooking = TimelineBooking> {
  room: TimelineRoom;
  bars: CalendarBar<T>[];
  laneCount: number;
  allotment: number;
}

export interface CalendarOccupancyDay {
  date: string;
  bookedUnits: number;
  totalUnits: number;
  /** 0..1, clamped for display. */
  ratio: number;
}

export interface CalendarTimeline<T extends TimelineBooking = TimelineBooking> {
  days: CalendarDay[];
  rows: CalendarRoomRow<T>[];
  occupancy: CalendarOccupancyDay[];
  totalUnits: number;
}

export type BookingTone = "checked-in" | "confirmed" | "pending" | "other";

function isoDate(year: number, month: number, day: number): string {
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
}

/** Add UTC days to an ISO `YYYY-MM-DD` date. */
export function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

/** Whole-day difference `to - from` for ISO `YYYY-MM-DD` dates. */
export function dayOffset(from: string, to: string): number {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS
  );
}

/** Every day of the month, Monday-first weekday indexing. */
export function monthDays(year: number, month: number): CalendarDay[] {
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days: CalendarDay[] = [];
  for (let day = 1; day <= count; day += 1) {
    const weekday =
      (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7;
    days.push({
      date: isoDate(year, month, day),
      day,
      weekday,
      isWeekend: weekday >= 5,
    });
  }
  return days;
}

/**
 * Query range for the reservation calendar API. `endDate` is the first day of
 * the next month (exclusive), matching the server's half-open overlap rule
 * (`check_in_date < endDate && check_out_date > startDate`).
 */
export function monthQueryRange(
  year: number,
  month: number
): { startDate: string; endDate: string } {
  return {
    startDate: isoDate(year, month, 1),
    endDate: isoDate(year, month + 1, 1),
  };
}

/** Visual tone for a calendar bar: in-house, confirmed, awaiting payment, or other. */
export function bookingTone(status: string): BookingTone {
  if (status === "checked_in") return "checked-in";
  if (status === "confirmed") return "confirmed";
  if (status === "pending" || status === "pending_payment") return "pending";
  return "other";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function roomAllotment(quantity?: number | null): number {
  const units = Number(quantity);
  return Number.isFinite(units) && units > 0 ? Math.trunc(units) : 1;
}

/**
 * Build the room x date timeline for one month.
 *
 * - A booking becomes one bar spanning its stay, clamped to the month.
 * - Overlapping bookings in the same room type get separate lanes so none
 *   cover each other (room types can hold several units).
 * - Occupancy sums booked units per night against the total room allotment.
 */
export function buildReservationTimeline<T extends TimelineBooking>({
  year,
  month,
  rooms,
  bookings,
}: {
  year: number;
  month: number;
  rooms: TimelineRoom[];
  bookings: T[];
}): CalendarTimeline<T> {
  const days = monthDays(year, month);
  const firstDate = days[0]?.date ?? isoDate(year, month, 1);
  const endDateExclusive = addDays(days[days.length - 1]?.date ?? firstDate, 1);
  const totalUnits = rooms.reduce(
    (sum, room) => sum + roomAllotment(room.quantity),
    0
  );

  const bookingsByRoom = new Map<string, T[]>();
  for (const booking of bookings) {
    if (!booking.room_id) continue;
    const overlapsMonth =
      booking.check_in_date < endDateExclusive &&
      booking.check_out_date > firstDate;
    if (!overlapsMonth) continue;
    const list = bookingsByRoom.get(booking.room_id) ?? [];
    list.push(booking);
    bookingsByRoom.set(booking.room_id, list);
  }

  const rows: CalendarRoomRow<T>[] = rooms.map((room) => {
    const bars: CalendarBar<T>[] = (bookingsByRoom.get(room.id) ?? [])
      .map((booking) => {
        const startIndex = clamp(
          dayOffset(firstDate, booking.check_in_date),
          0,
          days.length
        );
        const endIndex = clamp(
          dayOffset(firstDate, booking.check_out_date),
          0,
          days.length
        );
        return {
          booking,
          startIndex,
          endIndex,
          span: endIndex - startIndex,
          lane: 0,
        };
      })
      .filter((bar) => bar.span > 0)
      .sort(
        (a, b) =>
          a.startIndex - b.startIndex ||
          a.endIndex - b.endIndex ||
          a.booking.id.localeCompare(b.booking.id)
      );

    // Greedy lane packing: reuse the first lane that is free at startIndex.
    const laneEnds: number[] = [];
    for (const bar of bars) {
      let lane = laneEnds.findIndex((end) => end <= bar.startIndex);
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(bar.endIndex);
      } else {
        laneEnds[lane] = bar.endIndex;
      }
      bar.lane = lane;
    }

    return {
      room,
      bars,
      laneCount: laneEnds.length,
      allotment: roomAllotment(room.quantity),
    };
  });

  const occupancy: CalendarOccupancyDay[] = days.map((day) => ({
    date: day.date,
    bookedUnits: 0,
    totalUnits,
    ratio: 0,
  }));

  for (const row of rows) {
    for (const bar of row.bars) {
      const units = roomAllotment(bar.booking.quantity);
      for (let index = bar.startIndex; index < bar.endIndex; index += 1) {
        const day = occupancy[index];
        if (day) day.bookedUnits += units;
      }
    }
  }

  for (const day of occupancy) {
    day.ratio =
      day.totalUnits > 0 ? Math.min(1, day.bookedUnits / day.totalUnits) : 0;
  }

  return { days, rows, occupancy, totalUnits };
}
