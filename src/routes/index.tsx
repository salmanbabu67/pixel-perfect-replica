import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Gallery } from "@/components/site/Gallery";
import { Packages } from "@/components/site/Packages";
import { Seating } from "@/components/site/Seating";
import {
  DIRECTIONS_URL,
  IMG_H,
  IMG_W,
  MAP_EMBED_URL,
  NO_PACKAGE,
  PHONE_LANDLINE,
  PHONE_MOBILE,
  WHATSAPP_URL,
  celebrations,
  corporate,
  photos,
} from "@/lib/venue";

const TITLE = "Luxe Line Banquet Hall in Coimbatore | Ginger Coimbatore";
const DESCRIPTION =
  "Luxe Line is a 1,100 sq ft pillarless banquet hall for up to 120 guests at Ginger Coimbatore, with a 15-seat meeting room. Enquire by WhatsApp or phone.";

const WHATSAPP_HELLO = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hello Luxe Line, I would like to enquire about an event.",
)}`;

const venueSchema = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: "Luxe Line Banquet Hall",
  description: DESCRIPTION,
  telephone: ["+917397778026", "+914223531533"],
  maximumAttendeeCapacity: 120,
  floorSize: { "@type": "QuantitativeValue", value: 1100, unitCode: "FTK" },
  hasMap: DIRECTIONS_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  containedInPlace: { "@type": "Hotel", name: "Ginger Coimbatore" },
  amenityFeature: [
    "Wi-Fi",
    "Built-in audio-visual system",
    "Portable stage",
    "Podium",
    "Valet parking",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(venueSchema) }],
  }),
  component: Index,
});

const nav = [
  { href: "#layouts", label: "Layouts" },
  { href: "#meeting-room", label: "Meeting room" },
  { href: "#events", label: "Events" },
  { href: "#packages", label: "Packages" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
];

const facilities = [
  "Wi-Fi",
  "Built-in audio-visual system",
  "Portable stage",
  "Podium",
  "Water bottles",
  "Scribbling pad and pencil",
  "Mint candies",
  "Valet parking",
];

const cta = "h-12 rounded-none px-6 text-base font-semibold";

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`block leading-none ${className}`} aria-label="Luxe Line, Banquet Hall at Ginger Coimbatore">
      <span className="block font-display text-2xl tracking-tight sm:text-[1.7rem]">Luxe Line</span>
      <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.1em] opacity-70 sm:text-[0.65rem] sm:tracking-[0.18em]">
        Banquet Hall at Ginger Coimbatore
      </span>
    </a>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className="eyebrow text-brass-deep">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      <div className="brass-rule mt-6 w-40" />
    </>
  );
}

function Index() {
  const [pkg, setPkg] = useState(NO_PACKAGE);

  const enquireAbout = (label: string) => {
    setPkg(label);
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="pb-16 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:flex lg:justify-between lg:px-8">
          <Wordmark className="min-w-0" />
          <nav aria-label="Sections" className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <Button asChild className="h-10 shrink-0 rounded-none px-4 font-semibold">
            <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp">
              <MessageCircle className="size-4" />
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">Enquire on WhatsApp</span>
            </a>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative lg:grid lg:min-h-[min(calc(100svh-4.25rem),46rem)] lg:grid-cols-2">
          <div className="absolute inset-0 lg:relative lg:inset-auto lg:order-2">
            <img
              src={photos.theatre.src}
              alt={photos.theatre.alt}
              width={IMG_W}
              height={IMG_H}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink from-20% via-ink/80 via-55% to-ink/10 lg:hidden" />
          </div>
          <div className="relative flex min-h-[calc(100svh-8.5rem)] flex-col justify-end px-5 pb-10 pt-48 text-ivory lg:min-h-0 lg:justify-center lg:px-12 lg:py-20 lg:text-foreground xl:px-20">
            <p className="eyebrow text-brass lg:text-brass-deep">Banquet hall · Meeting room</p>
            <h1 className="mt-4 text-[2.7rem] leading-[1.02] sm:text-6xl xl:text-7xl">
              Celebrations and conferences in <em className="text-brass lg:text-brass-deep">Coimbatore</em>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory/85 lg:text-muted-foreground">
              A 1,100 sq ft pillarless indoor hall for up to 120 guests.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className={cta}>
                <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className={`${cta} border-ivory bg-transparent text-ivory hover:bg-ivory hover:text-ink lg:border-foreground lg:text-foreground lg:hover:bg-foreground lg:hover:text-background`}
              >
                <a href={PHONE_MOBILE.href}>
                  <Phone className="size-5" />
                  Call {PHONE_MOBILE.label}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <Seating />

        {/* Meeting room */}
        <section id="meeting-room" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <img
              src={photos.meeting.src}
              alt={photos.meeting.alt}
              width={IMG_W}
              height={IMG_H}
              loading="lazy"
              decoding="async"
              className="aspect-[8/9] w-full object-cover"
            />
            <div>
              <SectionHead eyebrow="Meeting room" title="A boardroom for fifteen" />
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                For executive interviews, private discussions and team huddles.
              </p>
              <dl className="mt-10 grid grid-cols-3 border-y border-border">
                {[
                  { k: "Size", v: "245", u: "sq ft" },
                  { k: "Seats", v: "15", u: "guests" },
                  { k: "Style", v: "Board", u: "room" },
                ].map((s, i) => (
                  <div key={s.k} className={`py-6 ${i > 0 ? "border-l border-border pl-4 sm:pl-6" : ""}`}>
                    <dt className="eyebrow text-brass-deep">{s.k}</dt>
                    <dd className="mt-2">
                      <span className="font-display text-3xl sm:text-4xl">{s.v}</span>{" "}
                      <span className="text-sm text-muted-foreground">{s.u}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Events */}
        <section id="events" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
            <SectionHead eyebrow="Events" title="What we host" />
            <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
              {[
                { title: "Celebrations", items: celebrations },
                { title: "Corporate and institutional", items: corporate },
              ].map((g) => (
                <div key={g.title}>
                  <h3 className="text-2xl italic text-brass-deep">{g.title}</h3>
                  <ul className="mt-4">
                    {g.items.map((it) => (
                      <li key={it} className="border-b border-border py-3 font-display text-2xl sm:text-3xl">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
          <SectionHead eyebrow="Facilities" title="Included with the hall" />
          <ul className="mt-10 grid grid-cols-2 gap-x-6 lg:grid-cols-4">
            {facilities.map((f, i) => (
              <li key={f} className="border-t border-border py-5">
                <span className="font-display text-sm text-brass-deep">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-1 text-base font-medium leading-snug sm:text-lg">{f}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="border-t border-border">
          <Packages onEnquire={enquireAbout} />
        </div>

        <div className="border-t border-border bg-card">
          <Gallery />
        </div>

        {/* Enquiry */}
        <section id="enquire" className="bg-ink text-ivory">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8 lg:py-28">
            <div>
              <p className="eyebrow text-brass">Enquire</p>
              <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">Tell us about your event</h2>
              <div className="brass-rule mt-6 w-40" />
              <p className="mt-6 max-w-sm leading-relaxed text-ivory/75">
                Fill in the details and we will open WhatsApp with your message ready to send.
              </p>
              <a href={PHONE_MOBILE.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-brass hover:underline">
                <Phone className="size-4" />
                Or call {PHONE_MOBILE.label}
              </a>
            </div>
            <div className="bg-background p-5 text-foreground sm:p-8">
              <EnquiryForm pkg={pkg} onPkgChange={setPkg} />
            </div>
          </div>
        </section>

        {/* Location */}
        <section id="location" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionHead eyebrow="Location" title="At Ginger Coimbatore" />
            </div>
            <Button asChild variant="outline" className={`${cta} border-foreground bg-transparent`}>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin className="size-5" />
                Get directions
              </a>
            </Button>
          </div>
          <iframe
            title="Map showing Ginger Coimbatore"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-10 h-80 w-full border border-border sm:h-[28rem]"
          />
        </section>
      </main>

      <footer className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          <Wordmark />
          <div>
            <p className="eyebrow text-brass">Call</p>
            <ul className="mt-3 space-y-2 text-lg">
              <li>
                <a href={PHONE_MOBILE.href} className="hover:text-brass">{PHONE_MOBILE.label}</a>
              </li>
              <li>
                <a href={PHONE_LANDLINE.href} className="hover:text-brass">{PHONE_LANDLINE.label}</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-brass">Find us</p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-lg hover:text-brass"
            >
              Ginger Coimbatore, on Google Maps
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ivory/15 md:hidden" data-testid="mobile-bar">
        <a href={PHONE_MOBILE.href} className="flex h-14 items-center justify-center gap-2 bg-ink font-semibold text-ivory">
          <Phone className="size-5" />
          Call
        </a>
        <a
          href={WHATSAPP_HELLO}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-primary font-semibold text-primary-foreground"
        >
          <MessageCircle className="size-5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
