import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Candy, CarFront, ClipboardPen, Lectern, MapPin, Menu, MessageCircle, Phone, Projector, Sparkles, Theater, Wifi, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Enquiry, type EnquiryPreset } from "@/components/site/Enquiry";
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
  whatsappLink,
  celebrations,
  corporate,
  photos,
} from "@/lib/venue";

const TITLE = "Luxe Line Banquet Hall in Coimbatore | Ginger Coimbatore";
const DESCRIPTION =
  "Luxe Line is a 1,100 sq ft pillarless banquet hall for up to 120 guests at Ginger Coimbatore, with a 15-seat meeting room. Enquire by WhatsApp or phone.";

const WHATSAPP_HELLO = whatsappLink("Hello Luxe Line, I would like to enquire about an event.");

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
  { href: "#events", label: "Occasions" },
  { href: "#layouts", label: "Layouts" },
  { href: "#meeting-room", label: "Meeting room" },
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

const cta = "h-12 rounded-none px-7 text-base font-semibold";
const shell = "mx-auto max-w-7xl px-6 lg:px-10";

const facilityIcons: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  "Built-in audio-visual system": Projector,
  "Portable stage": Theater,
  Podium: Lectern,
  "Scribbling pad and pencil": ClipboardPen,
  "Mint candies": Candy,
  "Valet parking": CarFront,
};

const occasionGroups = [
  { title: "Celebrations", items: celebrations },
  { title: "Corporate and institutional", items: corporate },
];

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
      <p className="eyebrow flex items-center gap-4 text-brass">
        <span className="h-px w-10 bg-brass" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-5 text-balance text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
    </>
  );
}

function Index() {
  const [preset, setPreset] = useState<EnquiryPreset>({ eventType: "", pkg: NO_PACKAGE, nonce: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTarget = useRef<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const enquire = (eventType: string, pkg: string) => {
    setPreset((current) => ({ eventType, pkg, nonce: current.nonce + 1 }));
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="luxury-site">
      <header className="site-header sticky top-0 z-40 border-b border-brass/25 bg-ink/90 text-ivory backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:flex lg:justify-between lg:px-10 lg:py-5">
          <Wordmark className="min-w-0" />
          <nav aria-label="Sections" className="hidden items-center gap-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="nav-link text-ivory/85 transition-colors hover:text-ivory">
                {n.label}
              </a>
            ))}
          </nav>
          <Button asChild className="hidden h-10 shrink-0 rounded-none px-5 font-semibold lg:inline-flex">
            <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp">
              <MessageCircle className="size-4" />
              Enquire on WhatsApp
            </a>
          </Button>
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 shrink-0 text-ivory hover:bg-ivory/10 hover:text-ivory lg:hidden" aria-label="Open menu">
                <Menu className="size-7" aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-menu border-none bg-ink text-ivory" aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                const href = menuTarget.current;
                if (!href) return;
                event.preventDefault();
                menuTarget.current = null;
                requestAnimationFrame(() => {
                  const section = document.getElementById(href.slice(1));
                  const heading = section?.querySelector("h2");
                  if (heading instanceof HTMLElement) {
                    heading.tabIndex = -1;
                    heading.focus({ preventScroll: true });
                  }
                  (heading ?? section)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
                });
              }}>
              <DialogTitle className="sr-only">Navigation menu</DialogTitle>
              <div className="font-display text-3xl text-brass">Luxe Line</div>
              <nav aria-label="Mobile sections" className="mt-8 flex flex-col gap-5">
                {[...nav, { href: "#enquire", label: "Enquiry form" }].map((n) => (
                  <a key={n.href} href={n.href} className="font-hero text-3xl leading-tight text-ivory hover:text-brass"
                    onClick={(event) => {
                      event.preventDefault();
                      menuTarget.current = n.href;
                      setMenuOpen(false);
                    }}>{n.label}</a>
                ))}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section aria-label="Welcome to Luxe Line" className="hero relative isolate flex flex-col overflow-hidden bg-ink text-ivory">
          <div className="absolute inset-0 -z-10">
            <img
              src={photos.theatre.src}
              alt={photos.theatre.alt}
              width={IMG_W}
              height={IMG_H}
              fetchPriority="high"
              decoding="async"
              className="hero-photo absolute inset-0 h-full w-full object-cover"
            />
            <div className="hero-shade absolute inset-0" />
          </div>
          <div className={`${shell} flex w-full flex-1 flex-col justify-end pb-7 pt-10 lg:pb-14 lg:pt-32`}>
            <h1 className="hero-heading max-w-4xl text-ivory">
              <span className="hero-word">Celebrate.</span>{" "}<span className="hero-word">Meet.</span>{" "}<span className="hero-word italic text-brass">Gather.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ivory lg:mt-7 lg:text-lg">
              A pillarless banquet hall for up to 120 guests in Coimbatore.
            </p>
            <div className="mt-9 hidden gap-4 lg:flex">
              <Button asChild className={cta}>
                <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className={`${cta} border-brass/60 bg-transparent text-ivory hover:bg-ivory hover:text-ink`}
              >
                <a href={PHONE_MOBILE.href}>
                  <Phone className="size-5" />
                  Call {PHONE_MOBILE.label}
                </a>
              </Button>
            </div>
            <Button asChild variant="outline" className={`${cta} mt-7 w-full border-ivory bg-transparent text-ivory hover:bg-ivory hover:text-ink lg:hidden`}>
              <a href="#packages">View packages</a>
            </Button>
          </div>
          <div role="group" aria-label="Venue at a glance" className="border-t border-brass/30 bg-ink/60 backdrop-blur-md">
            <div className={`${shell} hero-facts grid grid-cols-3 py-5 lg:py-7`}>
              {[{ value: "1,100", label: "Sq ft · Pillarless hall" }, { value: "120", label: "Guests · Theatre style" }, { value: "15", label: "Seats · Meeting room" }].map((fact) => (
                <div key={fact.value} className="px-2 text-center first:pl-0 last:pr-0 sm:px-6 lg:text-left lg:first:pl-0">
                  <p className="font-hero text-4xl leading-none text-brass sm:text-6xl">{fact.value}</p>
                  <p className="mt-2 text-[0.64rem] uppercase leading-relaxed tracking-[0.12em] text-ivory/85 sm:text-xs sm:tracking-[0.18em]">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Occasions */}
        <section id="events" className="relative isolate overflow-hidden bg-ink text-ivory">
          <img src={photos.cluster.src} alt="" width={IMG_W} height={IMG_H} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="events-shade absolute inset-0 -z-10" />
          <div className={`${shell} grid gap-12 py-20 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-32`}>
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow flex items-center gap-4 text-brass">
                <span className="h-px w-10 bg-brass" aria-hidden="true" />
                Your occasion
              </p>
              <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl">
                For life's celebrations. <em className="text-brass">And your next big idea.</em>
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-ivory/75">Choose an occasion to start your enquiry.</p>
            </div>
            <div className="grid gap-12">
              {occasionGroups.map((g) => (
                <div key={g.title}>
                  <h3 className="eyebrow font-sans text-brass">{g.title}</h3>
                  <ul className="mt-5 grid border-t border-brass/25 sm:grid-cols-2 sm:gap-x-10">
                    {g.items.map((it) => (
                      <li key={it} className="border-b border-brass/25">
                        <button
                          type="button"
                          onClick={() => enquire(it, "")}
                          aria-label={`Enquire about: ${it}`}
                          className="occasion-row flex w-full items-center justify-between gap-4 py-4 text-left font-hero text-2xl leading-tight text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass lg:text-[1.75rem]"
                        >
                          <span className="min-w-0">{it}</span>
                          <ArrowUpRight className="size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Seating />

        {/* Meeting room */}
        <section id="meeting-room" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[640px]">
              <img
                src={photos.meeting.src}
                alt={photos.meeting.alt}
                width={IMG_W}
                height={IMG_H}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-16 lg:px-16 lg:py-24">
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
                    <dt className="eyebrow text-brass">{s.k}</dt>
                    <dd className="mt-2">
                      <span className="font-hero text-4xl sm:text-5xl">{s.v}</span>{" "}
                      <span className="text-sm text-muted-foreground">{s.u}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <Button
                variant="outline"
                className={`${cta} mt-10 w-full border-brass/60 bg-transparent sm:w-fit`}
                onClick={() => enquire("Meeting room booking", "")}
              >
                Enquire about the meeting room
              </Button>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" aria-labelledby="facilities-title" className={`${shell} py-20 lg:py-32`}>
          <p className="eyebrow flex items-center gap-4 text-brass"><span className="h-px w-10 bg-brass" aria-hidden="true" />Facilities</p>
          <h2 id="facilities-title" className="mt-5 text-4xl leading-[1.05] sm:text-5xl">Already in the room</h2>
          <ul className="facilities-list mt-10 grid grid-cols-1 gap-x-16 border-t border-brass/35 sm:mt-14 sm:grid-cols-2">
            {facilities.map((f) => {
              const FacilityIcon = facilityIcons[f] ?? Sparkles;
              return (
                <li key={f} className="flex min-w-0 items-center gap-5 border-b border-brass/35 py-5 sm:gap-6 sm:py-6">
                  <span className="flex size-7 shrink-0 items-center justify-center text-brass">
                    {f === "Water bottles" ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-7" aria-hidden="true">
                        <path d="M10 3h4v4l3 5v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8l3-5V3Z" />
                        <path d="M10 3V1h4v2M11 13h3v5h-3z" />
                      </svg>
                    ) : (
                      <FacilityIcon className="size-7" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </span>
                  <p className="min-w-0 font-hero text-2xl leading-snug sm:text-[1.75rem] lg:text-3xl">{f}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="border-y border-border bg-surface">
          <Packages onEnquire={(label) => enquire("", label)} />
        </div>

        <Gallery />

        {/* Enquiry */}
        <section id="enquire" className="enquiry-section text-ivory">
          <div className={`${shell} grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-32`}>
            <div>
              <SectionHead eyebrow="Enquire" title="Tell us about your event" />
              <p className="mt-6 max-w-sm leading-relaxed text-ivory/75">
                Fill in the details and we will open WhatsApp with your message ready to send.
              </p>
              <a href={PHONE_MOBILE.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-brass hover:underline">
                <Phone className="size-4" />
                Or call {PHONE_MOBILE.label}
              </a>
            </div>
            <div className="enquiry-panel bg-card p-5 text-foreground sm:p-10">
              <Enquiry preset={preset} />
            </div>
          </div>
        </section>

        {/* Location */}
        <section id="location" className={`${shell} grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-32`}>
          <div>
            <SectionHead eyebrow="Location" title="At Ginger Coimbatore" />
            <ul className="mt-8 space-y-2 font-hero text-2xl">
              <li>
                <a href={PHONE_MOBILE.href} className="hover:text-brass">{PHONE_MOBILE.label}</a>
              </li>
              <li>
                <a href={PHONE_LANDLINE.href} className="hover:text-brass">{PHONE_LANDLINE.label}</a>
              </li>
            </ul>
            <Button asChild variant="outline" className={`${cta} mt-8 w-full border-brass/60 bg-transparent sm:w-fit`}>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin className="size-5" />
                Get directions
              </a>
            </Button>
          </div>
          <div className="overflow-hidden border border-brass/40">
            <iframe
              title="Map showing Ginger Coimbatore"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-dark block h-80 w-full sm:h-[30rem]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-brass/30 bg-surface text-ivory">
        <div className={`${shell} grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-3`}>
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
      <div className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-brass/30 lg:hidden" data-testid="mobile-bar">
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
