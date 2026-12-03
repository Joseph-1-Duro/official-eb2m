"use client";

import { useEffect, useState } from "react";
import { getCountdown } from "./countdown";
import type { CountdownParts } from "./countdown.type";

/** Deterministic first render: the server and the browser both paint zeros,
 *  then the effect takes over after hydration. This keeps the prerendered
 *  HTML stable instead of baking a build-time `Date.now()` into it. */
const EMPTY: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalMilliseconds: 0,
  isComplete: false,
};

/**
 * Live countdown to a target date. Re-renders on the next second boundary so
 * the display stays in step with the wall clock instead of drifting.
 */
export function useCountdown(target: string | number | Date): CountdownParts {
  const targetTime = new Date(target).getTime();
  const [parts, setParts] = useState<CountdownParts>(EMPTY);

  useEffect(() => {
    let timeoutId: number;

    const tick = () => {
      setParts(getCountdown(targetTime));
      timeoutId = window.setTimeout(tick, 1000 - (Date.now() % 1000));
    };

    tick();

    return () => window.clearTimeout(timeoutId);
  }, [targetTime]);

  return parts;
}
