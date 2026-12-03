"use client";

import { Pause, Play, SkipBack, SkipForward, Volume1, Volume2, VolumeX } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { usePlayer } from "@/components/player/player-provider";
import { cn } from "@/lib/utils";

export function PlayButton({
  size = "lg",
  className,
}: {
  size?: "lg" | "sm";
  className?: string;
}) {
  const { isPlaying, toggle } = usePlayer();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isPlaying ? "Pause the radio" : "Play the radio"}
      className={cn(
        "group grid place-items-center rounded-full bg-gradient-to-b from-[#f0cf92] to-[#c6923f] text-[#2a1a10] shadow-[0_10px_24px_-8px_rgba(198,146,63,0.85)] ring-1 ring-[#f8efdc]/30 transition hover:brightness-105 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/70",
        size === "lg" ? "size-14" : "size-11",
        className,
      )}
    >
      {isPlaying ? (
        <Pause
          className={cn("fill-current", size === "lg" ? "size-6" : "size-5")}
        />
      ) : (
        <Play
          className={cn(
            "translate-x-0.5 fill-current",
            size === "lg" ? "size-6" : "size-5",
          )}
        />
      )}
    </button>
  );
}

type SkipButtonProps = {
  className?: string;
  size?: "md" | "sm";
};

function SkipButton({
  direction,
  className,
  size = "md",
}: SkipButtonProps & { direction: "prev" | "next" }) {
  const { prev, next } = usePlayer();
  const Icon = direction === "prev" ? SkipBack : SkipForward;

  return (
    <button
      type="button"
      onClick={direction === "prev" ? prev : next}
      aria-label={
        direction === "prev" ? "Play the previous song" : "Play the next song"
      }
      className={cn(
        "grid place-items-center rounded-full border border-[#f3e3c3]/15 bg-white/5 text-[#f3e3c3]/75 transition hover:border-[#f3e3c3]/25 hover:bg-white/10 hover:text-[#f8efdc] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/60",
        size === "md" ? "size-11" : "size-10",
        className,
      )}
    >
      <Icon className="size-4 fill-current" />
    </button>
  );
}

export function PrevButton(props: SkipButtonProps) {
  return <SkipButton direction="prev" {...props} />;
}

export function NextButton(props: SkipButtonProps) {
  return <SkipButton direction="next" {...props} />;
}

export function VolumeControl({ className }: { className?: string }) {
  const { volume, isMuted, setVolume, toggleMute } = usePlayer();
  const silent = isMuted || volume === 0;
  const VolumeIcon = silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className={cn("relative z-10 flex items-center gap-2", className)}>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={silent ? "Unmute the radio" : "Mute the radio"}
        aria-pressed={silent}
        title={silent ? "Unmute" : "Mute"}
        className="pointer-events-auto grid size-7 shrink-0 place-items-center rounded-full text-[#f3e3c3]/60 transition hover:bg-white/10 hover:text-[#f8efdc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/60"
      >
        <VolumeIcon className="size-4" />
      </button>
      <Slider
        value={[Math.round(volume * 100)]}
        onValueChange={(value) =>
          setVolume(Array.isArray(value) ? value[0] : value)
        }
        min={0}
        max={100}
        step={1}
        aria-label="Radio volume"
        className="w-20 sm:w-24"
      />
    </div>
  );
}
