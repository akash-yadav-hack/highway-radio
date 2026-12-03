import { cn } from "@/lib/utils";

export function Vinyl({
  spinning,
  cover,
  className,
}: {
  spinning: boolean;
  cover?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-[#0d0805] p-[5px] ring-1 ring-[#e5bd77]/25 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <div
        data-paused={!spinning}
        className="vinyl-spin relative h-full w-full overflow-hidden rounded-full"
      >
        {cover ? (
          // The cover is already a 600x600 CDN image shown at 64px; Next's
          // optimizer would add no value here and complicates the CDN path.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-radial-gradient(circle at center, #16100b 0px, #16100b 1px, #241a12 2px, #241a12 3px)",
            }}
          />
        )}

        {/* Fine vinyl grooves printed over the artwork. */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "repeating-radial-gradient(circle at center, transparent 0px, transparent 2.5px, rgba(8, 5, 3, 0.32) 2.5px, rgba(8, 5, 3, 0.32) 3.5px)",
          }}
        />

        {/* Glossy sheen sweeping across the disc. */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(125deg,rgba(255,255,255,0.26),transparent_36%,transparent_64%,rgba(255,255,255,0.08))]" />

        {/* Centre spindle hole. */}
        <div className="absolute left-1/2 top-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ffc371]/40 bg-[#16100c] shadow-[inset_0_1px_4px_rgba(0,0,0,0.9)]" />
      </div>
    </div>
  );
}
