"use client";

import { useEffect, useRef } from "react";
import { roadViews, type RoadView } from "@/lib/views";

const CROSSFADE_MS = 1500;

/**
 * All three clips stay stacked on top of each other so the cabin never jumps,
 * and the active one fades in over 1.5s. Idle clips are paused once the fade is
 * over (they keep their frame, so switching back resumes without a flash).
 */
export function TruckScene({ view }: { view: RoadView }) {
  const videos = useRef<Partial<Record<RoadView, HTMLVideoElement | null>>>({});

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const scene of roadViews) {
      const video = videos.current[scene.id];
      if (!video) continue;

      if (scene.id === view) {
        void video.play().catch(() => {});
      } else if (!video.paused) {
        timers.push(setTimeout(() => video.pause(), CROSSFADE_MS + 120));
      }
    }

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [view]);

  return (
    <div className="scene-in absolute inset-0 overflow-hidden bg-[#0d0a08]">
      {roadViews.map((scene) => {
        const active = scene.id === view;

        return (
          <video
            key={scene.id}
            ref={(element) => {
              videos.current[scene.id] = element;
            }}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={scene.poster}
            aria-hidden
            tabIndex={-1}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out motion-reduce:transition-none ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={scene.video} type="video/mp4" />
          </video>
        );
      })}

      {/* Readability for the header and the player, without hiding the road. */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0b0806]/85 via-[#0b0806]/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0806]/40 via-transparent to-[#0b0806]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(10,8,6,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[#d9a45a]/[0.06] mix-blend-soft-light" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
