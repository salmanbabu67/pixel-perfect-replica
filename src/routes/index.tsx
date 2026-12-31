import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Award, Baby, BriefcaseBusiness, Cake, Candy, CarFront, ClipboardPen, Flower2, GraduationCap, Heart, HeartHandshake, Lectern, MapPin, Menu, MessageCircle, Mic2, Phone, Presentation, Projector, Sparkles, Theater, Stethoscope, Users, Wifi, type LucideIcon } from "lucide-react";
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

const facilityIcons: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  "Built-in audio-visual system": Projector,
  "Portable stage": Theater,
  Podium: Lectern,
  "Scribbling pad and pencil": ClipboardPen,
  "Mint candies": Candy,
  "Valet parking": CarFront,
};

const occasionIcons: Record<string, LucideIcon> = {
  Birthday: Cake,
  Marriage: Heart,
  "Wedding reception": HeartHandshake,
  "Naming ceremony": Baby,
  "Baby shower": Baby,
  "Puberty ceremony": Flower2,
  "Get-together": Users,
  Reunion: Users,
  "Retirement party": Award,
  "Corporate event": BriefcaseBusiness,
  "Day conference": Presentation,
  "Doctors' conference": Stethoscope,
  "College annual function": GraduationCap,
};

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
      <header className="site-header sticky top-0 z-40 border-b border-brass/30 bg-ink/95 text-ivory backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:flex lg:justify-between lg:px-10 lg:py-5">
          <Wordmark className="min-w-0" />
          <nav aria-label="Sections" className="hidden items-center gap-5 text-base font-medium lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-ivory transition-colors hover:text-brass">
                {n.label}
              </a>
            ))}
          </nav>
          <Button asChild className="hidden h-10 shrink-0 rounded-none px-4 font-semibold lg:inline-flex">
            <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp">
              <MessageCircle className="size-4" />
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">Enquire on WhatsApp</span>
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
                  <a key={n.href} href={n.href} className="font-display text-3xl leading-tight text-ivory hover:text-brass"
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
        <section aria-label="Welcome to Luxe Line" className="luxury-hero relative isolate overflow-hidden bg-ink text-ivory">
          <div className="absolute inset-0">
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
          <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-6 pb-12 pt-32 lg:px-16 lg:pb-20 lg:pt-40">
            <h1 className="hero-heading max-w-3xl text-ivory">
              <span className="hero-word">Celebrate.</span>{" "}<span className="hero-word">Meet.</span>{" "}<span className="hero-word">Gather.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-ivory lg:mt-10 lg:text-lg">
              A pillarless banquet hall for up to 120 guests in Coimbatore.
            </p>
            <div className="mt-10 hidden gap-4 lg:mt-12 lg:flex">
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
            <Button asChild variant="outline" className={`${cta} mt-10 w-fit border-ivory bg-transparent text-ivory hover:bg-ivory hover:text-ink lg:hidden`}>
              <a href="#packages">View packages</a>
            </Button>
          </div>
        </section>

        <section aria-label="Venue at a glance" className="venue-glance border-y border-brass/30 bg-ink text-ivory">
          <div className="mx-auto grid max-w-6xl grid-cols-3 px-5 py-6 lg:py-8">
            {[{ value: "1,100", label: "Sq ft · Pillarless hall" }, { value: "120", label: "Guests · Theatre style" }, { value: "15", label: "Seats · Meeting room" }].map((fact) => (
              <div key={fact.value} className="px-2 text-center sm:px-6">
                <p className="font-hero text-3xl text-brass sm:text-5xl">{fact.value}</p>
                <p className="mt-2 text-[0.68rem] uppercase leading-relaxed tracking-[0.12em] text-ivory/85 sm:text-sm">{fact.label}</p>
              </div>
            ))}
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
              className="meeting-photo aspect-[8/9] w-full object-cover"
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
                      <span className="font-hero text-3xl sm:text-4xl">{s.v}</span>{" "}
                      <span className="text-sm text-muted-foreground">{s.u}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Events */}
        <section id="events" className="events-section relative isolate overflow-hidden bg-ink text-ivory">
          <img src={photos.cluster.src} alt="" width={IMG_W} height={IMG_H} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-ink/90" />
          <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
            <p className="eyebrow text-brass">Your occasion</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-tight sm:text-6xl">For life's celebrations.<br /><em className="text-brass">And your next big idea.</em></h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {[
                { title: "Celebrations", items: celebrations, icon: Sparkles },
                { title: "Corporate and institutional", items: corporate, icon: BriefcaseBusiness },
              ].map((g) => (
                <div key={g.title} className="border border-brass/30 bg-ink/50 p-5 sm:p-8">
                    <div className="flex items-center gap-4 border-b border-brass/25 pb-6">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-brass/40 text-brass">
                        <g.icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
                      </span>
                      <h3 className="min-w-0 text-2xl italic text-brass">{g.title}</h3>
                    </div>
                    <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-6">
                    {g.items.map((it) => {
                      const OccasionIcon = occasionIcons[it] ?? Mic2;
                      return (
                        <li key={it} className="flex items-center gap-3 border-b border-brass/15 py-4 text-sm leading-relaxed text-ivory/85">
                          <OccasionIcon className="size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                          <span className="min-w-0">{it}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" aria-labelledby="facilities-title" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-28">
          <p className="eyebrow flex items-center gap-5 text-brass-deep"><span className="h-px w-12 bg-brass" aria-hidden="true" />Facilities</p>
          <h2 id="facilities-title" className="mt-7 text-4xl leading-[1.1] sm:text-5xl">Already in the room</h2>
          <ul className="facilities-list mt-10 grid grid-cols-1 gap-x-14 border-t border-brass/50 sm:mt-14 sm:grid-cols-2">
            {facilities.map((f) => {
              const FacilityIcon = facilityIcons[f] ?? Sparkles;
              return (
                <li key={f} className="flex min-w-0 items-start gap-5 border-b border-brass/50 py-6 sm:gap-6 sm:py-7">
                  <span className="mt-1 flex size-7 shrink-0 items-center justify-center text-brass-deep">
                    {f === "Water bottles" ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-7" aria-hidden="true">
                        <path d="M10 3h4v4l3 5v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8l3-5V3Z" />
                        <path d="M10 3V1h4v2M11 13h3v5h-3z" />
                      </svg>
                    ) : (
                      <FacilityIcon className="size-7" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </span>
                  <p className="min-w-0 font-display text-[1.4rem] leading-[1.45] sm:text-[1.65rem] lg:text-[1.85rem]">{f}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="border-t border-border">
          <Packages onEnquire={(label) => enquire("", label)} />
        </div>

        <div className="border-t border-border bg-card">
          <Gallery />
        </div>

        {/* Enquiry */}
        <section id="enquire" className="enquiry-section bg-ink text-ivory">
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
            <div className="enquiry-panel bg-background p-5 text-foreground sm:p-8">
              <Enquiry preset={preset} />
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
      <div className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ivory/15 lg:hidden" data-testid="mobile-bar">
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
