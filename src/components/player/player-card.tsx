"use client";

import { Equalizer } from "@/components/player/equalizer";
import { NextButton, PlayButton, PrevButton, VolumeControl } from "@/components/player/controls";
import { usePlayer } from "@/components/player/player-provider";
import { SeekBar } from "@/components/player/seek-bar";
import { Vinyl } from "@/components/player/vinyl";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export function PlayerCard({ className }: { className?: string }) {
  const { track, isPlaying, elapsedLabel, durationLabel } = usePlayer();
  const meta = trackMeta(track);

  return (
    <section
      aria-label="Highway radio player"
      className={cn(
        "w-full max-w-[430px] select-none rounded-[30px] border border-[#d9a45a]/35 bg-[#1a1310]/92 p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="rounded-[24px] border border-white/10 bg-gradient-to-b from-[#3b2a1d] via-[#2d2017] to-[#211710] px-6 pb-5 pt-4">
        <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.28em] text-[#f3e6d2]/55">
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#d9a45a] shadow-[0_0_10px_#d9a45a]" />
            Highway Radio
          </span>
          <span className="flex items-center gap-2">
            98.3 fm
            <Equalizer playing={isPlaying} />
          </span>
        </div>

        <div className="mt-5 flex items-center gap-5">
          <Vinyl spinning={isPlaying} className="size-[92px]" />
          <div className="min-w-0 flex-1">
            <p className="font-hand text-lg leading-none text-[#e0b877]">
              now playing
            </p>
            <h2 className="mt-1 truncate font-display text-2xl leading-tight text-[#f8efe0]">
              {track.title}
            </h2>
            {meta ? (
              <p className="mt-1 truncate text-sm text-[#f3e6d2]/70">{meta}</p>
            ) : null}
            {track.artist ? (
              <p className="mt-0.5 truncate text-[11px] text-[#f3e6d2]/45">
                {track.artist}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-5">
          <SeekBar />
          <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#f3e6d2]/45">
            <span>{elapsedLabel}</span>
            <span className="font-hand text-[13px] normal-case tracking-normal text-[#f3e6d2]/35">
              drag to seek
            </span>
            <span>{durationLabel}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <VolumeControl className="flex-1" />

          <div className="flex items-center gap-2">
            <PrevButton />
            <PlayButton />
            <NextButton />
          </div>

          <span className="flex flex-1 justify-end font-hand text-sm text-[#f3e6d2]/45">
            tape A
          </span>
        </div>
      </div>
    </section>
  );
}
