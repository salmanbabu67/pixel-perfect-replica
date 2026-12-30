import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { IMG_H, IMG_W, photos } from "@/lib/venue";

const items = [
  { ...photos.theatre, caption: "Theatre style" },
  { ...photos.cluster, caption: "Cluster style" },
  { ...photos.ushape, caption: "U-shape" },
  { ...photos.meeting, caption: "Meeting room" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : items[open];
  const step = (d: number) =>
    setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
      <p className="eyebrow text-brass-deep">Gallery</p>
      <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">See the space</h2>
      <div className="brass-rule mt-6 w-40" />

      <ul className="luxury-gallery mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {items.map((it, i) => (
          <li key={it.caption}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${it.caption}`}
              className="group relative block aspect-[4/5] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <img
                src={it.src}
                alt={it.alt}
                width={IMG_W}
                height={IMG_H}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent px-3 pb-3 pt-10 text-left text-sm font-medium text-ivory">
                {it.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="w-[calc(100%-1.5rem)] max-w-2xl gap-0 border-0 bg-ink p-0 text-ivory"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogTitle className="sr-only">{current?.caption ?? "Photo"}</DialogTitle>
          <DialogDescription className="sr-only">{current?.alt ?? ""}</DialogDescription>
          {current && (
            <div className="relative">
              <img
                src={current.src}
                alt={current.alt}
                width={IMG_W}
                height={IMG_H}
                className="max-h-[80vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory hover:bg-ink focus-visible:outline-2 focus-visible:outline-brass"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory hover:bg-ink focus-visible:outline-2 focus-visible:outline-brass"
              >
                <ChevronRight className="size-5" />
              </button>
              <p className="px-4 py-3 text-sm" data-testid="lightbox-caption">
                {current.caption}
                <span className="text-ivory/60">
                  {" "}
                  · {(open ?? 0) + 1} of {items.length}
                </span>
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
