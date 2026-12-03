/** View model for the home-page countdown. Built from an event MDX file's
 *  frontmatter by `EventCountdown`, so the client never imports the schema. */
export type CountdownEvent = {
  id: string;
  occasion: string;
  location: string;
  /** Local wall-clock date-time, e.g. "2026-12-27T18:00:00". */
  startsAt: string;
  /** Local wall-clock end date-time, when the event file sets `endTime`. */
  endsAt?: string;
  /** False when the event file has no `time`; the UI then shows the day only. */
  hasTime: boolean;
};

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMilliseconds: number;
  isComplete: boolean;
};
