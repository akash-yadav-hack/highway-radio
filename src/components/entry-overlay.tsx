"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Play, Truck } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";

export function EntryOverlay() {
  const { started, start } = usePlayer();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // The gate only exposes one action, so keep focus on it until the radio
  // starts. This also stops Tab from reaching the player behind the overlay.
  useEffect(() => {
    buttonRef.current?.focus();
    const trapTab = (event: KeyboardEvent) => {
      if (event.key === "Tab") event.preventDefault();
    };
    document.addEventListener("keydown", trapTab);
    return () => document.removeEventListener("keydown", trapTab);
  }, []);

  if (started) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-title"
      aria-describedby="entry-copy"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0b0806]/60 px-5 py-10 backdrop-blur-[2px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(217,164,90,0.2),transparent_48%)]" />

      <div className="entry-panel relative w-full max-w-md text-center">
        <p className="font-hand text-2xl text-[#e0b877]">the road is calling</p>

        <div className="mx-auto mt-4 grid size-16 place-items-center rounded-full border border-[#f3e6d2]/25 bg-[#140f0b]/70 text-[#f1d19a] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-sm">
          <Truck className="size-7" />
        </div>

        <h1
          id="entry-title"
          className="mt-5 font-display text-5xl leading-[0.95] text-[#f8efe0] drop-shadow-[0_6px_20px_rgba(0,0,0,0.65)] sm:text-6xl"
        >
          Highway
          <br />
          Radio
        </h1>

        <p
          id="entry-copy"
          className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-[#f3e6d2]/65"
        >
          Three windows. One long road. Old Hindi songs playing all the way
          home.
        </p>

        <button
          ref={buttonRef}
          type="button"
          onClick={start}
          className="group mt-8 inline-flex items-center gap-3 rounded-full border border-[#f8efe0]/25 bg-gradient-to-b from-[#f1d19a] to-[#c99345] px-6 py-2.5 text-sm font-semibold text-[#2a1a10] shadow-[0_22px_45px_-18px_rgba(201,147,69,0.95)] transition hover:brightness-105 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8efe0]/70"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#2a1a10] text-[#f3e6d2]">
            <Play className="size-3.5 translate-x-px fill-current" />
          </span>
          Start the engine
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.28em] text-[#f3e6d2]/40">
          Sound on · playing on loop
        </p>

        <div className="mt-8 flex items-center justify-center gap-3 text-[#e0b877]/60">
          <span className="h-px w-12 bg-current" />
          <span className="size-1 rotate-45 bg-current" />
          <span className="h-px w-12 bg-current" />
        </div>
      </div>
    </div>
  );
}
