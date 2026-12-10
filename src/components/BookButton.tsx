"use client";

import { requestBooking } from "@/lib/booking";

type Props = { note: string; label: string; className?: string };

export function BookButton({ note, label, className = "" }: Props) {
  return (
    <button
      type="button"
      onClick={() => requestBooking(note)}
      className={`rounded-full bg-brass px-5 py-2.5 font-semibold text-night transition-transform hover:-translate-y-0.5 ${className}`}
    >
      {label}
    </button>
  );
}
