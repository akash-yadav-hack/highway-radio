import { cn } from "@/lib/utils";

export function Equalizer({
  playing,
  className,
}: {
  playing: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-3 items-end gap-[2px]",
        !playing && "eq-paused",
        className,
      )}
    >
      {[0, 1, 2, 3].map((bar) => (
        <span
          key={bar}
          className="eq-bar w-[2px] rounded-full bg-[#d6a23f]"
          style={{
            height: "100%",
            animationDelay: `${bar * 180}ms`,
          }}
        />
      ))}
    </span>
  );
}
