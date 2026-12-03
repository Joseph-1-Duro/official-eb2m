import type { CountdownParts } from "./countdown.type";

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 60 * SECONDS_PER_MINUTE;
const SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR;

/**
 * Break the time between `now` and `target` into days, hours, minutes, and
 * seconds. Seconds are rounded up so the display only reaches zero once the
 * target time has actually passed.
 */
export function getCountdown(target: string | number | Date, now = Date.now()): CountdownParts {
  const targetMs = new Date(target).getTime();
  const remainingMs = Number.isNaN(targetMs) ? 0 : Math.max(0, targetMs - now);
  const totalSeconds = Math.ceil(remainingMs / 1000);

  return {
    days: Math.floor(totalSeconds / SECONDS_PER_DAY),
    hours: Math.floor((totalSeconds % SECONDS_PER_DAY) / SECONDS_PER_HOUR),
    minutes: Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE),
    seconds: totalSeconds % SECONDS_PER_MINUTE,
    totalMilliseconds: remainingMs,
    isComplete: remainingMs === 0,
  };
}
