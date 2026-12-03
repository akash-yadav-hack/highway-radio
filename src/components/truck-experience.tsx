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

      <div className="pointer-events-none fixed bottom-[28px] left-1/2 z-40 hidden w-[90%] max-w-[580px] -translate-x-1/2 md:block">
        <PlayerCard />
      </div>

      <MobileDock />
      <EntryOverlay />
    </main>
  );
}
