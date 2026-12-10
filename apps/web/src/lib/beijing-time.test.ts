import { describe, expect, it } from "vitest";
import {
  beijingTimeFormatter,
  fromBeijingCalendarDate,
  getCalendarMonth,
  toBeijingCalendarDate
} from "./beijing-time";

describe("Beijing deadline time", () => {
  it("places a UTC December deadline on the following January day in Beijing", () => {
    const dueAt = new Date("2026-12-31T16:05:00.000Z");
    const calendarDate = toBeijingCalendarDate(dueAt);

    expect(calendarDate.toISOString()).toBe("2027-01-01T00:05:00.000Z");
    expect(getCalendarMonth(calendarDate).toISOString()).toBe(
      "2027-01-01T00:00:00.000Z"
    );
    expect(beijingTimeFormatter.format(dueAt)).toBe("00:05");
  });

  it("converts a selected Beijing time to an instant across a browser DST gap", () => {
    const calendarDate = new Date(Date.UTC(2026, 2, 8, 2, 30));

    expect(fromBeijingCalendarDate(calendarDate).toISOString()).toBe(
      "2026-03-07T18:30:00.000Z"
    );
  });
});
