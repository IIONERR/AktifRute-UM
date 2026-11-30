import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { Facility } from "@/data/facilities";
import { PIN_LABEL } from "@/data/facilities";
import { PinMark } from "@/components/pin-swatch";

type Props = {
  facility: Facility | null;
  onOpenChange: (open: boolean) => void;
  onChoose: (facility: Facility) => void;
  onShowMap: (facility: Facility) => void;
};

export function DetailDialog({ facility, onOpenChange, onChoose, onShowMap }: Props) {
  const [photo, setPhoto] = useState(0);
  useEffect(() => setPhoto(0), [facility?.id]);

  return (
    <Dialog.Root open={!!facility} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/45" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(860px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-card bg-card shadow-float">
          {facility ? (
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="bg-green-soft">
                <img
                  src={facility.photos[photo]}
                  alt={facility.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                {facility.photos.length > 1 ? (
                  <div className="flex gap-2 p-3">
                    {facility.photos.map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        aria-label={`Foto ${index + 1}`}
                        onClick={() => setPhoto(index)}
                        className={`overflow-hidden rounded-lg border-2 ${index === photo ? "border-green" : "border-transparent"}`}
                      >
                        <img src={src} alt="" className="h-14 w-20 object-cover" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className="p-5 sm:p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-muted uppercase">
                      <PinMark pin={facility.pin} className="size-4" />
                      {PIN_LABEL[facility.pin]} · {facility.category}
                    </p>
                    <Dialog.Title className="mt-1 font-display text-2xl font-extrabold">{facility.name}</Dialog.Title>
                    <Dialog.Description className="mt-1 text-sm text-muted">{facility.positionNote}</Dialog.Description>
                  </div>
                  <Dialog.Close className="grid size-11 shrink-0 place-items-center rounded-full border border-line" aria-label="Tutup">
                    <X className="size-4" />
                  </Dialog.Close>
                </div>
                <p className="text-sm leading-relaxed text-ink">{facility.description}</p>
                <dl className="mt-4 grid gap-2">
                  {facility.prices.map((line) => (
                    <div key={line.label} className="flex items-baseline justify-between gap-3 rounded-xl bg-paper px-3 py-2">
                      <dt className="text-xs text-muted">{line.label}</dt>
                      <dd className="text-right text-sm font-bold tabular-nums">{line.value}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-3 px-3 text-sm">
                    <dt className="text-muted">Pajak</dt>
                    <dd className="font-semibold">{facility.tax}</dd>
                  </div>
                  <div className="px-3 text-sm">
                    <dt className="text-muted">Jam</dt>
                    <dd className="font-semibold">
                      {facility.hours}{" "}
                      {!facility.hoursVerified ? (
                        <span className="font-medium text-muted">Perlu verifikasi.</span>
                      ) : null}
                    </dd>
                  </div>
                </dl>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {facility.amenities.map((item) => (
                    <li key={item} className="rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-green-dark">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-2">
                  <button type="button" className="h-12 rounded-xl bg-green text-sm font-bold text-on-green" onClick={() => onChoose(facility)}>
                    Pilih tempat ini
                  </button>
                  <a
                    href={facility.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-xl bg-green-soft text-sm font-bold text-green-dark"
                  >
                    Buka di Maps
                  </a>
                  <button type="button" className="h-11 text-sm font-semibold text-green" onClick={() => onShowMap(facility)}>
                    Lihat penanda di peta
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
