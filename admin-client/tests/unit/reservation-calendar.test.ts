import { describe, it, expect } from "vitest";
import {
  addDays,
  bookingTone,
  buildReservationTimeline,
  dayOffset,
  monthDays,
  monthQueryRange,
  type TimelineBooking,
  type TimelineRoom,
} from "../../utils/reservation-calendar";

const rooms: TimelineRoom[] = [
  { id: "r1", room_name: "Deluxe 810", quantity: 2 },
  { id: "r2", room_name: "Double 789", quantity: 1 },
];

function booking(overrides: Partial<TimelineBooking>): TimelineBooking {
  return {
    id: "b1",
    booking_code: "TN-1001",
    status: "confirmed",
    check_in_date: "2026-11-20",
    check_out_date: "2026-11-22",
    room_id: "r1",
    quantity: 1,
    ...overrides,
  };
}

describe("reservation calendar helpers", () => {
  describe("date math", () => {
    it("adds days across month and year boundaries", () => {
      expect(addDays("2026-11-30", 1)).toBe("2026-12-01");
      expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
      expect(addDays("2026-11-01", -1)).toBe("2026-10-31");
    });

    it("returns whole-day offsets", () => {
      expect(dayOffset("2026-11-01", "2026-11-20")).toBe(19);
      expect(dayOffset("2026-11-01", "2026-11-30")).toBe(29);
      expect(dayOffset("2026-11-01", "2026-10-31")).toBe(-1);
    });

    it("builds a Monday-first month of days", () => {
      const november = monthDays(2026, 11);
      expect(november).toHaveLength(30);
      // 2026-11-01 is a Sunday (weekday 6, weekend).
      expect(november[0]).toEqual({
        date: "2026-11-01",
        day: 1,
        weekday: 6,
        isWeekend: true,
      });
      // 2026-11-30 is a Monday (weekday 0).
      expect(november[29]).toEqual({
        date: "2026-11-30",
        day: 30,
        weekday: 0,
        isWeekend: false,
      });
      // Leap February.
      expect(monthDays(2024, 2)).toHaveLength(29);
    });

    it("uses an exclusive end date for the calendar query range", () => {
      expect(monthQueryRange(2026, 11)).toEqual({
        startDate: "2026-11-01",
        endDate: "2026-12-01",
      });
      expect(monthQueryRange(2026, 12)).toEqual({
        startDate: "2026-12-01",
        endDate: "2027-01-01",
      });
    });
  });

  describe("bookingTone", () => {
    it("maps statuses to the four bar tones", () => {
      expect(bookingTone("checked_in")).toBe("checked-in");
      expect(bookingTone("confirmed")).toBe("confirmed");
      expect(bookingTone("pending")).toBe("pending");
      expect(bookingTone("pending_payment")).toBe("pending");
      expect(bookingTone("completed")).toBe("other");
      expect(bookingTone("cancelled")).toBe("other");
    });
  });

  describe("buildReservationTimeline", () => {
    it("renders one bar spanning the stay nights (checkout night is free)", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms,
        bookings: [booking({})],
      });

      expect(timeline.days).toHaveLength(30);
      expect(timeline.totalUnits).toBe(3);
      expect(timeline.rows).toHaveLength(2);
      const row = timeline.rows[0]!;
      expect(row.bars).toHaveLength(1);
      // Nov 20 is index 19; checkout Nov 22 is index 21 -> nights 20 and 21.
      expect(row.bars[0]).toMatchObject({
        startIndex: 19,
        endIndex: 21,
        span: 2,
        lane: 0,
      });
      expect(timeline.rows[1]!.bars).toEqual([]);
    });

    it("clamps bookings crossing the month edges and keeps last-day check-ins", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms,
        bookings: [
          // Stay Oct 30 -> Nov 3 occupies Nov 1 and Nov 2.
          booking({
            id: "edge-start",
            check_in_date: "2026-10-30",
            check_out_date: "2026-11-03",
          }),
          // Checkout on Nov 1 does not occupy November.
          booking({
            id: "ends-before",
            room_id: "r2",
            check_in_date: "2026-10-31",
            check_out_date: "2026-11-01",
          }),
          // Checking in on the last day of the month must still appear.
          booking({
            id: "last-day",
            room_id: "r2",
            check_in_date: "2026-11-30",
            check_out_date: "2026-12-02",
          }),
        ],
      });

      const r1 = timeline.rows[0]!;
      expect(r1.bars).toHaveLength(1);
      expect(r1.bars[0]).toMatchObject({ startIndex: 0, endIndex: 2, span: 2 });

      const r2 = timeline.rows[1]!;
      expect(r2.bars).toHaveLength(1);
      expect(r2.bars[0]).toMatchObject({
        startIndex: 29,
        endIndex: 30,
        span: 1,
      });
    });

    it("stacks overlapping bookings into separate lanes", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms,
        bookings: [
          booking({
            id: "a",
            check_in_date: "2026-11-20",
            check_out_date: "2026-11-22",
          }),
          booking({
            id: "b",
            check_in_date: "2026-11-21",
            check_out_date: "2026-11-23",
          }),
          booking({
            id: "c",
            check_in_date: "2026-11-22",
            check_out_date: "2026-11-24",
          }),
        ],
      });

      const row = timeline.rows[0]!;
      expect(row.laneCount).toBe(2);
      const lanes = Object.fromEntries(
        row.bars.map((bar) => [bar.booking.id, bar.lane])
      );
      expect(lanes).toEqual({ a: 0, b: 1, c: 0 });
    });

    it("sums booked units per night and clamps occupancy ratio", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms,
        bookings: [
          booking({
            id: "a",
            check_in_date: "2026-11-20",
            check_out_date: "2026-11-22",
            quantity: 2,
          }),
          booking({
            id: "b",
            check_in_date: "2026-11-21",
            check_out_date: "2026-11-23",
            quantity: 2,
          }),
        ],
      });

      const occupancy = Object.fromEntries(
        timeline.occupancy.map((day) => [day.date, day])
      );
      expect(occupancy["2026-11-19"]).toMatchObject({
        bookedUnits: 0,
        totalUnits: 3,
        ratio: 0,
      });
      expect(occupancy["2026-11-20"]).toMatchObject({
        bookedUnits: 2,
        ratio: 2 / 3,
      });
      // Both bookings overlap on the night of Nov 21: 4 booked of 3 units.
      expect(occupancy["2026-11-21"]).toMatchObject({
        bookedUnits: 4,
        totalUnits: 3,
        ratio: 1,
      });
      expect(occupancy["2026-11-22"]).toMatchObject({ bookedUnits: 2 });
      expect(occupancy["2026-11-23"]).toMatchObject({ bookedUnits: 0 });
    });

    it("ignores bookings for rooms outside the active list", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms,
        bookings: [booking({ room_id: "inactive-room" })],
      });
      expect(timeline.rows.every((row) => row.bars.length === 0)).toBe(true);
      expect(timeline.occupancy.every((day) => day.bookedUnits === 0)).toBe(
        true
      );
    });

    it("defaults missing room and booking quantities to one unit", () => {
      const timeline = buildReservationTimeline({
        year: 2026,
        month: 11,
        rooms: [{ id: "r1", room_name: "Single 247" }],
        bookings: [booking({ quantity: null })],
      });
      expect(timeline.totalUnits).toBe(1);
      expect(timeline.occupancy[19]).toMatchObject({
        bookedUnits: 1,
        totalUnits: 1,
        ratio: 1,
      });
    });
  });
});
