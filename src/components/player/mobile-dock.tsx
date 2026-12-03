"use client";

import { NextButton, PlayButton, PrevButton, VolumeControl } from "@/components/player/controls";
import { usePlayer } from "@/components/player/player-provider";
import { SeekBar } from "@/components/player/seek-bar";
import { Vinyl } from "@/components/player/vinyl";
import { trackMeta } from "@/lib/tracks";

export function MobileDock() {
  const { track, isPlaying, elapsedLabel, durationLabel, error } = usePlayer();
  const meta = [trackMeta(track), track.artist].filter(Boolean).join(" · ");

  return (
    <div className="fixed inset-x-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 md:hidden">
      <div className="rounded-xl border border-[#d9a45a]/30 bg-[#1a1310]/94 px-2.5 pb-2 pt-2.5 shadow-[0_16px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <Vinyl spinning={isPlaying} cover={track.cover} className="size-9" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm leading-tight text-[#f8efe0]">
              {track.title}
            </p>
            {error ? (
              <p role="alert" className="mt-0.5 truncate text-[9px] text-[#efb49c]">
                {error}
              </p>
            ) : meta ? (
              <p className="mt-0.5 truncate text-[9px] text-[#f3e6d2]/55">
                {meta}
              </p>
            ) : null}
          </div>
          <PrevButton size="sm" />
          <PlayButton size="sm" />
          <NextButton size="sm" />
        </div>

        <div className="mt-1.5">
          <SeekBar />
          <div className="flex items-center justify-between gap-3">
            <VolumeControl />
            <span className="font-mono text-[9px] text-[#f3e6d2]/45">
              {elapsedLabel} / {durationLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
