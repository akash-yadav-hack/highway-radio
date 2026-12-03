"use client";

import { Equalizer } from "@/components/player/equalizer";
import { NextButton, PlayButton, PrevButton, VolumeControl } from "@/components/player/controls";
import { usePlayer } from "@/components/player/player-provider";
import { SeekBar } from "@/components/player/seek-bar";
import { Vinyl } from "@/components/player/vinyl";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export function PlayerCard({ className }: { className?: string }) {
  const { track, isPlaying, elapsedLabel, durationLabel, error } = usePlayer();
  const meta = [trackMeta(track), track.artist].filter(Boolean).join(" · ");

  return (
    <section
      aria-label="Highway radio player"
      className={cn(
        "pointer-events-auto w-full select-none rounded-[18px] border border-[#ffc371]/25 bg-[#16100c]/[0.82] px-[22px] py-[14px] shadow-[0_16px_44px_-16px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/[0.04] backdrop-blur-[12px]",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <Vinyl spinning={isPlaying} cover={track.cover} className="size-16" />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="truncate font-display text-xl leading-tight text-[#f8efe0]">
              {track.title}
            </h2>
            <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#d9a45a]/70 sm:flex">
              <Equalizer playing={isPlaying} />
              98.3 fm
            </span>
          </div>

          {error ? (
            <p
              role="alert"
              className="mt-0.5 truncate text-[11px] text-[#efb49c]"
            >
              {error}
            </p>
          ) : meta ? (
            <p className="mt-0.5 truncate text-[11px] text-[#f3e6d2]/55">
              {meta}
            </p>
          ) : null}

          <div className="mt-2">
            <SeekBar />
          </div>
          <div className="mt-0.5 flex items-center justify-between font-mono text-[9px] text-[#f3e6d2]/45">
            <span>{elapsedLabel}</span>
            <span>{durationLabel}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="flex items-center gap-1.5">
            <PrevButton size="sm" />
            <PlayButton size="sm" />
            <NextButton size="sm" />
          </div>
          <VolumeControl />
        </div>
      </div>
    </section>
  );
}
