"use client";

import { Sun, Sunrise, Sunset } from "lucide-react";
import { roadViews, type RoadView } from "@/lib/views";
import { cn } from "@/lib/utils";

const icons = {
  morning: Sunrise,
  afternoon: Sun,
  evening: Sunset,
} as const;

export function ViewSwitcher({
  value,
  onChange,
}: {
  value: RoadView;
  onChange: (view: RoadView) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Choose the road view"
      className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-[#f0dfc7]/15 bg-[#140f0b]/65 p-1 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.9)] backdrop-blur-md"
    >
      {roadViews.map((view) => {
        const Icon = icons[view.id];
        const active = value === view.id;

        return (
          <button
            key={view.id}
            type="button"
            onClick={() => onChange(view.id)}
            aria-pressed={active}
            aria-label={`${view.label} drive`}
            title={`${view.label} · ${view.hours}`}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[9px] uppercase tracking-[0.18em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/60 sm:px-2.5",
              active
                ? "bg-gradient-to-b from-[#f1d19a] to-[#c99345] text-[#2a1a10] shadow-[0_4px_14px_-6px_rgba(201,147,69,0.9)]"
                : "text-[#f0dfc7]/55 hover:bg-white/5 hover:text-[#f8efe0]",
            )}
          >
            <Icon className="size-3.5" />
            <span className="hidden lg:inline">{view.label}</span>
          </button>
        );
      })}
    </div>
  );
}
