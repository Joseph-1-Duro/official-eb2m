import Link from "next/link";
import { getUpcomingEvents } from "@/lib/articles";
import { getEventStartsAt } from "@/lib/date";
import Countdown from "./Countdown";

/** The next event from `src/content/events/`, or the empty state until one
 *  is announced. Only frontmatter feeds the countdown; the event body is not
 *  rendered here. */
export default function EventCountdown() {
  const [event] = getUpcomingEvents();

  if (!event) {
    return (
      <section id="countdown" className="countdown" aria-labelledby="countdown-title">
        <div className="countdown__inner">
          <div className="countdown__intro">
            <p className="countdown__eyebrow">Upcoming events</p>
            <h2 id="countdown-title" className="countdown__occasion">
              Mark your calendar
            </h2>
          </div>

          <div className="countdown__empty">
            <p className="countdown__empty-note">
              No events scheduled yet. Our past work is in Activities.
            </p>
            <div className="countdown__empty-links">
              <Link href="/activities" className="countdown__link">
                Browse activities
              </Link>
              <Link href="/contact" className="countdown__link">
                Contact the association
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <Countdown
      event={{
        id: event.slug,
        occasion: event.title,
        location: event.venue ?? "",
        startsAt: getEventStartsAt(event),
        endsAt: event.endTime ? getEventStartsAt({ date: event.date, time: event.endTime }) : undefined,
        hasTime: Boolean(event.time),
      }}
    />
  );
}
