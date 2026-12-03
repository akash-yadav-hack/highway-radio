"use client";

import { Truck } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import { ViewSwitcher } from "@/components/view-switcher";
import type { RoadView } from "@/lib/views";

export function SiteHeader({
  view,
  onViewChange,
}: {
  view: RoadView;
  onViewChange: (view: RoadView) => void;
}) {
  const { isPlaying } = usePlayer();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-3 sm:p-5">
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#f3e6d2]/15 bg-[#140f0b]/60 py-1.5 pl-1.5 pr-3.5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.9)] backdrop-blur-md sm:gap-3 sm:pr-4">
        <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#f1d19a] to-[#a9502c] text-[#2a1a10] ring-1 ring-[#f8efe0]/30">
          <Truck className="size-4" />
        </span>
        <div className="leading-tight">
          <p className="font-display text-sm tracking-wide text-[#f8efe0]">
            Highway Radio
          </p>
          <p className="text-[8px] uppercase tracking-[0.28em] text-[#f3e6d2]/50">
            Truck FM · Est. 1974
          </p>
        </div>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        <ViewSwitcher value={view} onChange={onViewChange} />

        <div className="hidden items-center gap-2 rounded-full border border-[#f3e6d2]/15 bg-[#140f0b]/50 px-3.5 py-2 backdrop-blur-md md:flex">
          <span
            className={
              isPlaying
                ? "air-dot size-1.5 rounded-full bg-[#7fd1a5] shadow-[0_0_8px_#7fd1a5]"
                : "size-1.5 rounded-full bg-[#f3e6d2]/30"
            }
          />
          <span className="text-[9px] uppercase tracking-[0.22em] text-[#f3e6d2]/70">
            {isPlaying ? "On air" : "Standby"}
          </span>
        </div>
      </div>
    </header>
  );
}
