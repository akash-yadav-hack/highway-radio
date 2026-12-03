"use client";

import { useCallback, useRef, useState } from "react";
import { usePlayer } from "@/components/player/player-provider";
import { formatTime } from "@/lib/tracks";
import { cn } from "@/lib/utils";

/**
 * Pointer-driven timeline: clicking the track or dragging the thumb updates
 * `audio.currentTime` immediately, while local draft state keeps the UI stable
 * until the drag ends. Arrow keys, Home, End, PageUp, and PageDown seek too.
 */
export function SeekBar({ className }: { className?: string }) {
  const { track, progress, duration, seek, startSeeking, endSeeking } =
    usePlayer();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [draft, setDraft] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const max = Math.max(1, duration);
  const value = Math.min(Math.max(draft ?? progress, 0), max);
  const percent = (value / max) * 100;

  const seekToClientX = useCallback(
    (clientX: number) => {
      const element = trackRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      if (rect.width === 0) return;

      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const next = ratio * max;
      setDraft(next);
      seek(next);
    },
    [max, seek],
  );

  const finishDrag = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    setDraft(null);
    endSeeking();
  }, [endSeeking]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    // preventDefault keeps the drag from selecting text, but it also suppresses
    // the browser's default focus, so focus the slider explicitly.
    event.currentTarget.focus({ preventScroll: true });
    draggingRef.current = true;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    startSeeking();
    seekToClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    event.preventDefault();
    seekToClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        next = value - 5;
        break;
      case "ArrowRight":
      case "ArrowUp":
        next = value + 5;
        break;
      case "PageDown":
        next = value - 15;
        break;
      case "PageUp":
        next = value + 15;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = max;
        break;
      default:
        return;
    }

    event.preventDefault();
    seek(Math.min(max, Math.max(0, next)));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={`Seek through ${track.title}`}
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(value)}
      aria-valuetext={formatTime(value)}
      data-dragging={isDragging ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onKeyDown={handleKeyDown}
      className={cn(
        "group relative flex h-5 w-full cursor-pointer touch-none select-none items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efdc]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#16100c]",
        className,
      )}
    >
      <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-white/15 transition-[height] group-hover:h-[6px]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#a9502c] via-[#d9a45a] to-[#f3d79e]"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f8efdc]/40 bg-[#f8efdc] shadow-[0_0_0_4px_rgba(240,207,146,0.16)] transition-transform group-hover:scale-110",
          isDragging && "scale-110",
        )}
        style={{ left: `${percent}%` }}
      />
    </div>
  );
}
