"use client";

import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { CalendarDays, MapPin } from "lucide-react";
import { useCountdown } from "@/lib/useCountdown";
import { formatCountdownLabel, formatEventWhen } from "@/lib/countdown-format";
import type { CountdownEvent } from "@/lib/countdown.type";
import ShareButton from "./ShareButton";

const UNITS = [
  { key: "days", label: "days" },
  { key: "hours", label: "hours" },
  { key: "minutes", label: "minutes" },
  { key: "seconds", label: "seconds" },
] as const;

type CountdownProps = {
  event: CountdownEvent;
};

export default function Countdown({ event }: CountdownProps) {
  const countdown = useCountdown(event.startsAt);
  const when = formatEventWhen(event);
  const label = formatCountdownLabel(countdown, event.occasion);

  return (
    <section id="countdown" className="countdown" aria-labelledby="countdown-title">
      <div className="countdown__inner">
        <header className="countdown__header">
          <p className="countdown__eyebrow">Counting down to</p>
          <h2 id="countdown-title" className="countdown__occasion">
            {event.occasion}
          </h2>
          <p className="countdown__meta">
            <span className="countdown__meta-item">
              <CalendarDays className="countdown__meta-icon" size={16} aria-hidden="true" />
              <time dateTime={event.startsAt}>{when}</time>
            </span>
            {event.location ? (
              <span className="countdown__meta-item">
                <MapPin className="countdown__meta-icon" size={16} aria-hidden="true" />
                <span>{event.location}</span>
              </span>
            ) : null}
          </p>
        </header>

        <div className="countdown__units" role="timer" aria-label={label}>
          <NumberFlowGroup>
            {UNITS.map((unit) => (
              <div className="countdown__unit" key={unit.key}>
                <span className="countdown__number" aria-hidden="true">
                  <NumberFlow value={countdown[unit.key]} format={{ minimumIntegerDigits: 2 }} />
                </span>
                <span className="countdown__label" aria-hidden="true">
                  {unit.label}
                </span>
              </div>
            ))}
          </NumberFlowGroup>
        </div>

        <ShareButton event={event} countdown={countdown} />

        <p className="countdown__sr-only">{label}</p>
      </div>
    </section>
  );
}
