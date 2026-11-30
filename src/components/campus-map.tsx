import { useEffect, useRef, useState, type ReactNode } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { FACILITIES, leadPrice, type Facility } from "@/data/facilities";
import { PinMark } from "@/components/pin-swatch";

const ASPECT = 2200 / 1556;
const HIT_PX = 36;

type View = { s: number; x: number; y: number };

type Props = {
  activeId: string | null;
  onSelect: (id: string) => void;
  onOpenDetail: (id: string) => void;
};

export function CampusMap({ activeId, onSelect, onOpenDetail }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View>({ s: 1, x: 0, y: 0 });
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const drag = useRef<{ px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [tip, setTip] = useState<{ id: string; x: number; y: number } | null>(null);

  function commit(next: View) {
    const clamped = clampView(next);
    viewRef.current = clamped;
    setView(clamped);
  }

  function metrics() {
    const el = viewportRef.current;
    const vw = el?.clientWidth ?? 1;
    const vh = el?.clientHeight ?? 1;
    const imgH = vw / ASPECT;
    return { vw, vh, imgH };
  }

  function clampView(next: View): View {
    const { vw, vh, imgH } = metrics();
    const s = Math.min(5, Math.max(1, next.s));
    const sw = vw * s;
    const sh = imgH * s;
    const minX = Math.min(24, vw - sw + 24);
    const maxX = Math.max(vw - sw - 24, -24);
    const minY = Math.min(24, vh - sh + 24);
    const maxY = Math.max(vh - sh - 24, -24);
    const loX = Math.min(minX, maxX);
    const hiX = Math.max(minX, maxX);
    const loY = Math.min(minY, maxY);
    const hiY = Math.max(minY, maxY);
    return {
      s,
      x: Math.min(hiX, Math.max(loX, next.x)),
      y: Math.min(hiY, Math.max(loY, next.y)),
    };
  }

  function zoomAt(clientX: number, clientY: number, nextScale: number) {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ox = clientX - rect.left;
    const oy = clientY - rect.top;
    const current = viewRef.current;
    const s = Math.min(5, Math.max(1, nextScale));
    const wx = (ox - current.x) / current.s;
    const wy = (oy - current.y) / current.s;
    commit({ s, x: ox - wx * s, y: oy - wy * s });
  }

  function screenPoint(facility: Facility) {
    const el = viewportRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const { vw, imgH } = metrics();
    const current = viewRef.current;
    return {
      x: current.x + (facility.x / 100) * vw * current.s,
      y: current.y + (facility.y / 100) * imgH * current.s,
      left: rect.left,
      top: rect.top,
    };
  }

  function nearestId(clientX: number, clientY: number) {
    const el = viewportRef.current;
    if (!el) return null;
    let best: Facility | null = null;
    let bestD = HIT_PX;
    for (const facility of FACILITIES) {
      const point = screenPoint(facility);
      if (!point) continue;
      const dx = clientX - (point.left + point.x);
      const dy = clientY - (point.top + point.y);
      const dist = Math.hypot(dx, dy);
      if (dist <= bestD) {
        bestD = dist;
        best = facility;
      }
    }
    return best?.id ?? null;
  }

  function focus(facility: Facility, scale?: number) {
    const { vw, vh, imgH } = metrics();
    const s = scale ?? Math.max(viewRef.current.s, vw < 700 ? 4.2 : 2.7);
    commit({
      s,
      x: vw / 2 - (facility.x / 100) * vw * s,
      y: vh / 2 - (facility.y / 100) * imgH * s,
    });
  }

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const fit = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      const imgH = vw / ASPECT;
      const s = vw < 700 ? 4.4 : 2.55;
      const next = {
        s,
        x: vw / 2 - 0.27 * vw * s,
        y: vh / 2 - 0.3 * imgH * s,
      };
      const clamped = clampView(next);
      viewRef.current = clamped;
      setView(clamped);
    };
    fit();
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.12 : 0.9;
      zoomAt(event.clientX, event.clientY, viewRef.current.s * factor);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) {
      focused.current = true;
      return;
    }
    if (!activeId) return;
    const facility = FACILITIES.find((item) => item.id === activeId);
    if (facility) focus(facility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  const hovered = FACILITIES.find((item) => item.id === tip?.id);
  const active = FACILITIES.find((item) => item.id === activeId) ?? null;

  return (
    <div className="overflow-hidden rounded-card border border-line bg-card shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">Peta kawasan</p>
          <p className="font-display text-sm font-bold">Universitas Negeri Malang · 1:5.000</p>
        </div>
        <div className="flex items-center gap-1">
          <MapButton label="Perkecil" onClick={() => zoomBy(0.85)}>
            <Minus className="size-4" />
          </MapButton>
          <MapButton label="Perbesar" onClick={() => zoomBy(1.18)}>
            <Plus className="size-4" />
          </MapButton>
          <MapButton
            label="Tampilkan seluruh lembar"
            onClick={() => {
              commit({ s: 1, x: 0, y: 0 });
            }}
          >
            <RotateCcw className="size-4" />
          </MapButton>
        </div>
      </div>
      {active ? (
        <div data-sheet className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            <PinMark pin={active.pin} className="mt-0.5 size-6 shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-base font-extrabold">{active.name}</p>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted">{active.description}</p>
              <p className="mt-1 text-sm font-bold tabular-nums">{leadPrice(active)}</p>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-green px-4 text-sm font-bold text-on-green sm:w-44"
            onClick={() => onOpenDetail(active.id)}
          >
            Lihat detail fasilitas
          </button>
        </div>
      ) : null}
      <div
        ref={viewportRef}
        className="relative h-[68vh] min-h-80 touch-none overflow-hidden bg-green-soft/40 sm:h-[72vh]"
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest("[data-sheet]")) return;
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            pinch.current = {
              dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
              scale: viewRef.current.s,
            };
            drag.current = null;
            return;
          }
          drag.current = {
            px: event.clientX,
            py: event.clientY,
            x: viewRef.current.x,
            y: viewRef.current.y,
            moved: false,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current?.moved) {
            const hit = nearestId(event.clientX, event.clientY);
            setHoverId((current) => (current === hit ? current : hit));
            if (hit && hit !== activeId) {
              const facility = FACILITIES.find((item) => item.id === hit);
              const point = facility ? screenPoint(facility) : null;
              if (point) {
                setTip((current) => (current?.id === hit ? current : { id: hit, x: point.x, y: point.y }));
              }
            } else {
              setTip((current) => (current ? null : current));
            }
          }
          if (!pointers.current.has(event.pointerId)) return;
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
          if (pointers.current.size >= 2 && pinch.current) {
            const [a, b] = [...pointers.current.values()];
            const dist = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
            zoomAt(event.clientX, event.clientY, pinch.current.scale * (dist / pinch.current.dist));
            return;
          }
          if (!drag.current) return;
          const dx = event.clientX - drag.current.px;
          const dy = event.clientY - drag.current.py;
          if (Math.hypot(dx, dy) > 5) drag.current.moved = true;
          if (!drag.current.moved) return;
          commit({
            s: viewRef.current.s,
            x: drag.current.x + dx,
            y: drag.current.y + dy,
          });
        }}
        onPointerUp={(event) => {
          const wasDrag = drag.current?.moved;
          endPointer(event.pointerId);
          if (wasDrag) return;
          if ((event.target as HTMLElement).closest("[data-sheet]")) return;
          const hit = nearestId(event.clientX, event.clientY);
          if (hit) onSelect(hit);
        }}
        onPointerCancel={(event) => endPointer(event.pointerId)}
        onPointerLeave={() => {
          setHoverId(null);
          setTip(null);
        }}
      >
        <div
          className="absolute top-0 left-0 w-full will-change-transform"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`, transformOrigin: "0 0" }}
        >
          <img
            src="/peta/kawasan-bertanda.jpg"
            alt="Peta kawasan Universitas Negeri Malang dengan delapan penanda X fasilitas olahraga"
            width={2200}
            height={1556}
            draggable={false}
            className="block h-auto w-full select-none"
          />
          {FACILITIES.map((facility) => (
              <button
                key={facility.id}
                type="button"
                data-pin={facility.id}
                aria-label={facility.name}
                aria-pressed={facility.id === activeId}
                className="pointer-events-none absolute z-10 size-3 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${facility.x}%`, top: `${facility.y}%` }}
                onClick={() => onSelect(facility.id)}
              />
            ))}
        </div>
        {FACILITIES.map((facility) => {
          const on = facility.id === activeId || facility.id === hoverId;
          if (!on) return null;
          const vw = viewportRef.current?.clientWidth ?? 0;
          const imgH = vw / ASPECT;
          const x = view.x + (facility.x / 100) * vw * view.s;
          const y = view.y + (facility.y / 100) * imgH * view.s;
          return (
            <span
              key={facility.id}
              className="pointer-events-none absolute z-10 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper/20"
              style={{ left: x, top: y }}
            />
          );
        })}
        {hovered && tip && hovered.id !== activeId ? (
          <div
            className="pointer-events-none absolute z-20 max-w-56 -translate-x-1/2 -translate-y-full rounded-xl bg-ink px-3 py-2 text-on-green shadow-float"
            style={{ left: tip.x, top: Math.max(8, tip.y - 8) }}
          >
            <p className="text-sm font-semibold">{hovered.name}</p>
            <p className="text-xs text-lime">{hovered.positionNote}</p>
          </div>
        ) : null}
      </div>
      <p className="px-4 py-3 text-xs leading-relaxed text-muted">
        Ketuk tanda X untuk melihat fasilitas. Seret untuk menggeser, gulir atau cubit untuk memperbesar.
        Dua tanda kuning berbeda tempat: utara adalah Lapangan Voli, selatan adalah Lapangan Basket A2.
      </p>
    </div>
  );

  function zoomBy(factor: number) {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, viewRef.current.s * factor);
  }

  function endPointer(id: number) {
    pointers.current.delete(id);
    if (pointers.current.size < 2) pinch.current = null;
    drag.current = null;
  }
}

function MapButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-line bg-card text-green transition hover:bg-green-soft"
    >
      {children}
    </button>
  );
}
