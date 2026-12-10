import { DEFAULT_TIME_ZONE, HOUR_MS } from "./deadline";

const BEIJING_OFFSET_MS = 8 * HOUR_MS;

// Calendar dates use UTC fields to hold Beijing's date and time without device timezone rules.
export function toBeijingCalendarDate(instant: Date) {
  return new Date(instant.getTime() + BEIJING_OFFSET_MS);
}

export function fromBeijingCalendarDate(calendarDate: Date) {
  return new Date(calendarDate.getTime() - BEIJING_OFFSET_MS);
}

export function getCalendarMonth(calendarDate: Date, offset = 0) {
  return new Date(
    Date.UTC(
      calendarDate.getUTCFullYear(),
      calendarDate.getUTCMonth() + offset,
      1
    )
  );
}

export const beijingDateTimeFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: DEFAULT_TIME_ZONE,
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});

export const beijingTimeFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: DEFAULT_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});
