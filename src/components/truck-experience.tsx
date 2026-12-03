"use client";

import { EntryOverlay } from "@/components/entry-overlay";
import { MobileDock } from "@/components/player/mobile-dock";
import { PlayerCard } from "@/components/player/player-card";
import { usePlayer } from "@/components/player/player-provider";
import { SiteHeader } from "@/components/site-header";
import { TruckScene } from "@/components/truck-scene";
import { roadViews } from "@/lib/views";

export function TruckExperience() {
  const { index } = usePlayer();
  // Each song advances the background: morning → afternoon → evening → …
  const view = roadViews[index % roadViews.length].id;

  return (
    <main className="relative isolate h-dvh w-full overflow-hidden">
      <TruckScene view={view} />
      <SiteHeader />

      <div className="pointer-events-none absolute inset-0 hidden items-center justify-center px-4 pb-6 pt-24 md:flex">
        <div className="pointer-events-auto flex w-full max-w-[430px] flex-col items-center gap-4">
          <PlayerCard />
          <p className="font-hand text-sm text-[#f3e6d2]/50">
            auto-playing · windows down
          </p>
        </div>
      </div>

      <MobileDock />
      <EntryOverlay />
    </main>
  );
}
