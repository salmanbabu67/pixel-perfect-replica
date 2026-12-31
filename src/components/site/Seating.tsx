import { useEffect, useRef, useState } from "react";
import { IMG_H, IMG_W, layouts } from "@/lib/venue";
import { cn } from "@/lib/utils";

export function Seating() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const current = layouts[active] ?? layouts[0];

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const section = sectionRef.current;
    if (!header || !section) return;

    // Measure the existing header, including changes at responsive breakpoints.
    const updateOffset = () => {
      section.style.setProperty("--seating-header-height", `${header.getBoundingClientRect().height}px`);
    };
    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="layouts" className="luxury-layouts bg-ink text-ivory">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="text-center">
          <p className="eyebrow text-brass">Seating layouts</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-balance text-4xl leading-[1.05] sm:text-5xl">
            One hall, set three ways
          </h2>
          <div className="brass-rule mx-auto mt-6 w-40" />
        </div>

        <div className="mt-8 lg:mt-10">
          <div
            role="tablist"
            aria-label="Seating layouts"
            className="seating-tabs sticky top-[var(--seating-header-height,0px)] z-30 grid grid-cols-3 border-y border-ivory/15"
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
                  onPointerDown={(event) => {
                    // Native focus scroll would apply the page's anchor-link offset
                    // to a tab that is already visible directly below the header.
                    if (event.button !== 0) return;
                    event.preventDefault();
                    event.currentTarget.focus({ preventScroll: true });
                  }}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative min-w-0 px-1 py-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:px-4 sm:py-5",
                    selected ? "text-ivory" : "text-ivory/55 hover:text-ivory/80",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 -top-px h-0.5 bg-brass transition-opacity",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <span className="block font-hero text-base leading-tight sm:text-2xl lg:text-3xl">
                    {l.name}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-[0.68rem] font-medium tracking-wide sm:text-sm",
                      selected ? "text-brass" : "text-ivory/65",
                    )}
                  >
                    {l.guests} guests
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="layout-panel"
            aria-labelledby={`layout-tab-${current.id}`}
            className="layout-photo relative mt-4 aspect-[16/9] overflow-hidden sm:aspect-[16/10] lg:mt-8 lg:aspect-[16/8]"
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
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/70 to-transparent px-4 pb-4 pt-12 sm:px-7 sm:pb-7 sm:pt-20">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-live="polite">
                <span className="font-hero text-4xl leading-none text-brass sm:text-7xl">
                  {current.guests}
                </span>
                <span className="eyebrow">guests · {current.name}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75 sm:text-sm lg:hidden">{current.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
