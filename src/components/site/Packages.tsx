import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  categoryLabel,
  dietLabel,
  extras,
  formatPrice,
  packageLabel,
  packagePrices,
  type Category,
  type Diet,
} from "@/lib/venue";
import { cn } from "@/lib/utils";

const categories: Category[] = ["social", "corporate"];
const diets: Diet[] = ["veg", "nonveg"];

export function Packages({ onEnquire }: { onEnquire: (label: string) => void }) {
  const [category, setCategory] = useState<Category>("social");
  const [diet, setDiet] = useState<Diet>("veg");
  const list = packagePrices[category][diet];

  return (
    <section id="packages" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
      <p className="eyebrow text-brass-deep">Packages</p>
      <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">Per person, plus tax</h2>
      <div className="brass-rule mt-6 w-40" />

      <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-b border-border">
        <div role="tablist" aria-label="Package type" className="flex gap-8">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "-mb-px border-b-2 pb-3 font-display text-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-3xl",
                category === c
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {categoryLabel[c]}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Menu" className="mb-3 inline-flex border border-foreground">
          {diets.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={diet === d}
              onClick={() => setDiet(d)}
              className={cn(
                "px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                diet === d ? "bg-foreground text-background" : "text-foreground hover:bg-accent",
              )}
            >
              {dietLabel[d]}
            </button>
          ))}
        </div>
      </div>

      <ul className={cn("mt-8 grid gap-4", list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {list.map((p) => {
          const label = packageLabel(category, diet, p.name);
          return (
            <li
              key={label}
              className="package-luxury flex flex-col border border-border bg-card p-6 sm:p-8"
              data-testid="package-card"
            >
              <p className="eyebrow text-brass-deep">
                {categoryLabel[category]} · {dietLabel[diet]}
              </p>
              <h3 className="mt-3 text-3xl">{p.name}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl leading-none">{formatPrice(p.price)}</span>
                <span className="text-sm text-muted-foreground">per person + tax</span>
              </p>
              <Button
                variant="outline"
                className="mt-8 h-11 rounded-none border-foreground bg-transparent font-semibold"
                onClick={() => onEnquire(label)}
                aria-label={`Enquire about ${label}`}
              >
                Enquire
              </Button>
            </li>
          );
        })}
      </ul>

      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {extras.map((e) => (
          <li
            key={e.name}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border border-border px-6 py-5 sm:px-8"
          >
            <div className="min-w-0">
              <h3 className="text-2xl">{e.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{formatPrice(e.price)}</span> per
                person + tax
              </p>
            </div>
            <Button
              variant="outline"
              className="h-11 shrink-0 rounded-none border-foreground bg-transparent font-semibold"
              onClick={() => onEnquire(e.name)}
              aria-label={`Enquire about ${e.name}`}
            >
              Enquire
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
