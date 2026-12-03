import type { CountdownEvent, CountdownParts } from "./countdown.type";

/** Fixed locale: server and browser must format the same way or hydration
 *  will diff the date text. `en-US` also matches the reference template's
 *  "Sunday, December 27, 2026 at 6:00 PM". */
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const listFormatter = new Intl.ListFormat("en-US", {
  style: "long",
  type: "conjunction",
});

function pluralize(value: number, unit: string) {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

/** "Sunday, December 27, 2026 at 9:30 AM – 2:00 PM" — drops the time when the
 *  event file has none, and the end when it has only a start. */
export function formatEventWhen(event: CountdownEvent): string {
  const startsAt = new Date(event.startsAt);
  const date = dateFormatter.format(startsAt);

  if (!event.hasTime) {
    return date;
  }

  const start = timeFormatter.format(startsAt);
  if (!event.endsAt) {
    return `${date} at ${start}`;
  }

  return `${date} at ${start} – ${timeFormatter.format(new Date(event.endsAt))}`;
}

/** "24 days, 3 hours, 12 minutes, and 45 seconds to go" for the share text. */
export function formatRemaining(countdown: CountdownParts): string {
  return listFormatter.format([
    pluralize(countdown.days, "day"),
    pluralize(countdown.hours, "hour"),
    pluralize(countdown.minutes, "minute"),
    pluralize(countdown.seconds, "second"),
  ]);
}

/** Accessible summary of the timer, announced through the sr-only paragraph. */
export function formatCountdownLabel(countdown: CountdownParts, occasion: string): string {
  if (countdown.isComplete) {
    return `${occasion} has arrived`;
  }

  return (
    [
      pluralize(countdown.days, "day"),
      pluralize(countdown.hours, "hour"),
      pluralize(countdown.minutes, "minute"),
      pluralize(countdown.seconds, "second"),
    ].join(", ") + ` until ${occasion}`
  );
}
