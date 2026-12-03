"use client";

import { useSyncExternalStore, useState } from "react";
import { EntryOverlay } from "@/components/entry-overlay";
import { MobileDock } from "@/components/player/mobile-dock";
import { PlayerCard } from "@/components/player/player-card";
import { SiteHeader } from "@/components/site-header";
import { TruckScene } from "@/components/truck-scene";
import { currentRoadView, type RoadView } from "@/lib/views";

// The clock is read through useSyncExternalStore so the server can render a
// stable scene while the client hydrates with the driver's local time.
const subscribeToClock = () => () => {};
const getServerView = () => "morning" as RoadView;

export function TruckExperience() {
  const [manualView, setManualView] = useState<RoadView | null>(null);
  const autoView = useSyncExternalStore(
    subscribeToClock,
    currentRoadView,
    getServerView,
  );
  const view = manualView ?? autoView;

  return (
    <main className="relative isolate h-dvh w-full overflow-hidden">
      <TruckScene view={view} />
      <SiteHeader view={view} onViewChange={setManualView} />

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
