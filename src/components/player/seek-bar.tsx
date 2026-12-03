"use client";

import { Slider } from "@base-ui/react/slider";
import { usePlayer } from "@/components/player/player-provider";
import { cn } from "@/lib/utils";

/**
 * The line under the song title. Click anywhere on it or drag the dot to
 * scrub; arrow keys work when the thumb has focus.
 */
export function SeekBar({ className }: { className?: string }) {
  const { track, progress, duration, seek } = usePlayer();
  const max = Math.max(1, Math.floor(duration));
  const value = Math.min(Math.max(progress, 0), max);

  return (
    <Slider.Root
      value={[value]}
      min={0}
      max={max}
      step={1}
      onValueChange={(next) => seek(Array.isArray(next) ? next[0] : next)}
      aria-label={`Seek through ${track.title}`}
      className={cn("data-horizontal:w-full", className)}
    >
      <Slider.Control className="group relative flex h-5 w-full cursor-pointer touch-none select-none items-center">
        <Slider.Track className="relative h-[4px] w-full overflow-hidden rounded-full bg-white/15 transition-[height] group-hover:h-[6px]">
          <Slider.Indicator className="h-full rounded-full bg-gradient-to-r from-[#a9502c] via-[#d9a45a] to-[#f3d79e] transition-[width] duration-300 ease-linear" />
        </Slider.Track>
        <Slider.Thumb
          aria-label="Song position"
          className="block size-2.5 rounded-full border border-[#f8efdc]/40 bg-[#f8efdc] shadow-[0_0_0_4px_rgba(240,207,146,0.16)] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/70 data-dragging:scale-110"
        />
      </Slider.Control>
    </Slider.Root>
  );
}
