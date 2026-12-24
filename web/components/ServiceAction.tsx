"use client";

import { ArrowUpRight } from "lucide-react";
import {
  OPEN_FAQ_ASSISTANT_EVENT,
  OPEN_LEAD_QUALIFIER_EVENT,
} from "@/lib/interaction-events";

type ServiceActionProps = {
  label: string;
  destination: "lead-qualifier" | "faq-assistant";
};

export default function ServiceAction({
  label,
  destination,
}: ServiceActionProps) {
  function handleClick() {
    const eventName =
      destination === "faq-assistant"
        ? OPEN_FAQ_ASSISTANT_EVENT
        : OPEN_LEAD_QUALIFIER_EVENT;
    window.dispatchEvent(new Event(eventName));
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex min-h-7 cursor-pointer items-center gap-1 rounded-md text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      {label}
      <ArrowUpRight size={14} aria-hidden="true" />
    </button>
  );
}
