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
    <section id="packages" className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-24">
      <div className="text-center">
        <p className="eyebrow text-brass-deep">Packages</p>
        <h2 className="packages-heading mt-3 font-hero text-[32px] font-medium leading-[1.1] text-balance lg:text-[48px]">
          Dining packages
        </h2>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">Prices per person, plus tax.</p>
        <div className="brass-rule mx-auto mt-5 w-24" />
      </div>

      <div className="mt-8 flex flex-col items-center">
        <div role="tablist" aria-label="Package type" className="flex justify-center gap-8 border-b border-border">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "-mb-px border-b-2 pb-3 font-hero text-2xl font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-3xl",
                category === c
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {categoryLabel[c]}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Menu" className="mt-5 inline-flex border border-foreground">
          {diets.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={diet === d}
              onClick={() => setDiet(d)}
              className={cn(
                "px-5 py-2 font-hero text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                diet === d ? "bg-foreground text-background" : "text-foreground hover:bg-accent",
              )}
            >
              {dietLabel[d]}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-7 flex flex-col gap-3 md:flex-row md:flex-wrap md:justify-center md:gap-4">
        {list.map((p) => {
          const label = packageLabel(category, diet, p.name);
          return (
            <li
              key={label}
              className="package-luxury flex w-full items-center justify-between gap-3 border border-border bg-card px-4 py-4 md:w-[calc((100%_-_2rem)/3)] lg:px-5"
              data-testid="package-card"
            >
              <div className="min-w-0">
                <h3 className="font-hero text-xl font-medium leading-tight sm:text-2xl">{p.name}</h3>
                <p className="mt-1 font-hero text-2xl leading-none sm:text-3xl">{formatPrice(p.price)}</p>
              </div>
              <Button
                variant="outline"
                className="h-10 shrink-0 rounded-none border-foreground bg-transparent px-3 text-sm font-semibold sm:px-4"
                onClick={() => onEnquire(label)}
                aria-label={`Enquire about ${label}`}
              >
                Enquire
              </Button>
            </li>
          );
        })}
      </ul>

      <p className="mt-9 text-center text-sm font-semibold tracking-[0.14em] text-brass-deep">Also available</p>
      <ul className="mx-auto mt-4 max-w-3xl divide-y divide-border border-y border-border">
        {extras.map((e) => (
          <li
            key={e.name}
            className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-1 py-3 sm:px-2"
          >
            <h3 className="font-hero text-xl font-medium">{e.name}</h3>
            <p className="font-hero text-xl">{formatPrice(e.price)}</p>
            <Button
              variant="outline"
              className="h-9 shrink-0 rounded-none border-foreground bg-transparent px-3 text-xs font-semibold"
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
