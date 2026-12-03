import { cn } from "@/lib/utils";

export function Vinyl({
  spinning,
  className,
}: {
  spinning: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative shrink-0 rounded-full bg-[#0d0805] p-[5px] ring-1 ring-[#e5bd77]/25 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <div
        data-paused={!spinning}
        className="vinyl-spin relative h-full w-full rounded-full"
        style={{
          background:
            "repeating-radial-gradient(circle at center, #16100b 0px, #16100b 1px, #241a12 2px, #241a12 3px)",
        }}
      >
        <div className="absolute inset-[30%] grid place-items-center rounded-full bg-[#a9502c] ring-1 ring-[#f3e3c3]/20">
          <span className="font-mono text-[7px] tracking-[0.18em] text-[#f8efdc]/80">
            78
          </span>
        </div>
        <div className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0d0805]" />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(125deg,rgba(255,255,255,0.22),transparent_34%,transparent_66%,rgba(255,255,255,0.07))]" />
    </div>
  );
}
