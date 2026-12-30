import { useState } from "react";
import { IMG_H, IMG_W, layouts } from "@/lib/venue";
import { cn } from "@/lib/utils";

export function Seating() {
  const [active, setActive] = useState(0);
  const current = layouts[active] ?? layouts[0];

  return (
    <section id="layouts" className="luxury-layouts bg-ink text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
        <p className="eyebrow text-brass">Seating layouts</p>
        <h2 className="mt-3 max-w-xl text-4xl leading-[1.05] sm:text-5xl">
          One hall, set three ways
        </h2>
        <div className="brass-rule mt-6 w-40" />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-stretch lg:gap-14">
          <div
            role="tablist"
            aria-label="Seating layouts"
            className="grid grid-cols-3 border-y border-ivory/15 lg:order-2 lg:grid-cols-1 lg:content-center lg:border-y-0"
          >
            {layouts.map((l, i) => {
              const selected = i === active;
              return (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  id={`layout-tab-${l.id}`}
                  aria-selected={selected}
                  aria-controls="layout-panel"
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative px-2 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass lg:border-b lg:border-ivory/15 lg:px-0 lg:py-7",
                    selected ? "text-ivory" : "text-ivory/50 hover:text-ivory/80",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 -top-px h-0.5 bg-brass transition-opacity lg:inset-x-auto lg:inset-y-0 lg:-left-5 lg:h-auto lg:w-0.5",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <span className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
                    <span className="font-display text-lg leading-tight sm:text-xl lg:text-3xl">
                      {l.name}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium tracking-wide lg:text-sm",
                        selected ? "text-brass" : "",
                      )}
                    >
                      {l.guests} guests
                    </span>
                  </span>
                  <span className="mt-2 hidden max-w-sm text-sm leading-relaxed text-ivory/60 lg:block">
                    {l.note}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="layout-panel"
            aria-labelledby={`layout-tab-${current.id}`}
            className="layout-photo relative aspect-[8/9] overflow-hidden lg:order-1"
          >
            {layouts.map((l, i) => (
              <img
                key={l.id}
                src={l.photo.src}
                alt={i === active ? l.photo.alt : ""}
                aria-hidden={i !== active}
                width={IMG_W}
                height={IMG_H}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/70 to-transparent px-5 pb-5 pt-24 sm:px-7 sm:pb-7">
              <p className="flex items-baseline gap-3" aria-live="polite">
                <span className="font-display text-7xl leading-none text-brass sm:text-8xl">
                  {current.guests}
                </span>
                <span className="eyebrow">guests · {current.name}</span>
              </p>
              <p className="mt-2 text-sm text-ivory/75 lg:hidden">{current.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
