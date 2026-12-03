"use client";

import { useEffect, useState } from "react";
import type { CountdownEvent, CountdownParts } from "@/lib/countdown.type";
import {
  buildShareMessage,
  getShareUrl,
  shareCountdown,
  type ShareOutcome,
} from "@/lib/share";

type ShareStatus = "idle" | "sharing" | ShareOutcome;

const LABELS: Record<ShareStatus, string> = {
  idle: "Share countdown",
  sharing: "Sharing…",
  shared: "Shared!",
  copied: "Link copied!",
  cancelled: "Share countdown",
  failed: "Couldn't share",
};

type ShareButtonProps = {
  event: CountdownEvent;
  countdown: CountdownParts;
};

function ShareIcon() {
  return (
    <svg className="share__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="share__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="m5 12 4.5 4.5L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ShareButton({ event, countdown }: ShareButtonProps) {
  const [status, setStatus] = useState<ShareStatus>("idle");

  useEffect(() => {
    if (status === "idle" || status === "sharing") {
      return;
    }

    const timeoutId = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const isComplete = status === "shared" || status === "copied";
  const label = LABELS[status];

  const handleShare = async () => {
    if (status === "sharing") {
      return;
    }

    setStatus("sharing");

    const outcome = await shareCountdown({
      title: event.occasion,
      text: buildShareMessage({
        event,
        countdown,
        url: getShareUrl(),
      }),
    });

    setStatus(outcome === "cancelled" ? "idle" : outcome);
  };

  return (
    <div className="share">
      <button
        type="button"
        className="share__button"
        onClick={handleShare}
        disabled={status === "sharing"}
        aria-busy={status === "sharing"}
      >
        {isComplete ? <CheckIcon /> : <ShareIcon />}
        {label}
      </button>

      <span className="share__status" role="status" aria-live="polite">
        {status === "shared" || status === "copied" || status === "failed" ? label : ""}
      </span>
    </div>
  );
}
