import { cn } from "@/lib/cn";
import type { PinId } from "@/data/facilities";

const PIN_CLASS: Record<PinId, string> = {
  basket: "bg-pin-basket",
  voli: "bg-pin-voli",
  stadion: "bg-pin-stadion",
  kolam: "bg-pin-kolam",
  pantai: "bg-pin-pantai",
  tenis: "border border-ink/30 bg-pin-tenis",
  lab: "bg-pin-lab",
  a2: "bg-pin-a2",
};

export function PinSwatch({ pin, className }: { pin: PinId; className?: string }) {
  return (
    <span
      className={cn("inline-block size-3.5 shrink-0 rounded-sm shadow-sm", PIN_CLASS[pin], className)}
      aria-hidden="true"
    />
  );
}

export function PinMark({ pin, className }: { pin: PinId; className?: string }) {
  const light = pin === "voli" || pin === "a2" || pin === "pantai" || pin === "tenis" || pin === "kolam";
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7 drop-shadow-sm", className)} aria-hidden="true">
      <path
        d="M6 6 L26 26 M26 6 L6 26"
        fill="none"
        stroke={light ? "#142824" : "#fffcf7"}
        strokeWidth="8"
        strokeLinecap="square"
      />
      <path
        d="M6 6 L26 26 M26 6 L6 26"
        fill="none"
        className={strokeClass(pin)}
        strokeWidth="4.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function strokeClass(pin: PinId) {
  return {
    basket: "stroke-pin-basket",
    voli: "stroke-pin-voli",
    stadion: "stroke-pin-stadion",
    kolam: "stroke-pin-kolam",
    pantai: "stroke-pin-pantai",
    tenis: "stroke-pin-tenis",
    lab: "stroke-pin-lab",
    a2: "stroke-pin-a2",
  }[pin];
}
