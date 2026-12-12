"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  Armchair,
  BadgeCheck,
  Bus,
  Car,
  ChevronLeft,
  ChevronRight,
  Crown,
  Mail,
  MessageCircle,
  Mountain,
  Send,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal, RevealText } from "./Reveal";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Vehicle = {
  slug: string;
  make: string;
  name: string;
  cls: string;
  seats: string;
  ideal: string;
  /** keeps the car centred when the stage crops to a taller ratio on phones */
  position?: string;
};

// Showroom order: luxury first, then groups. Capacities are typical "up to"
// figures for each model — adjust if your actual vehicles differ.
const fleet: Vehicle[] = [
  { slug: "s-class", make: "Mercedes-Benz", name: "S-Class", cls: "Luxury sedan", seats: "Up to 3 guests", ideal: "VIP guests · business · weddings", position: "40% 60%" },
  { slug: "g-class", make: "Mercedes-Benz", name: "G-Class", cls: "Luxury SUV", seats: "Up to 4 guests", ideal: "VIP transfers · city & mountain roads", position: "45% 60%" },
  { slug: "land-cruiser-300", make: "Toyota", name: "Land Cruiser 300", cls: "Premium SUV", seats: "Up to 6 guests", ideal: "Business trips · long-distance travel", position: "45% 60%" },
  { slug: "land-cruiser-4x4", make: "Toyota", name: "Land Cruiser 4×4 Expedition", cls: "Off-road 4×4", seats: "Up to 4 guests + gear", ideal: "Mountains · deserts · remote routes", position: "50% 60%" },
  { slug: "v-class", make: "Mercedes-Benz", name: "V-Class", cls: "Premium minivan", seats: "Up to 7 guests", ideal: "Families · delegations · airport transfers", position: "45% 60%" },
  { slug: "sprinter", make: "Mercedes-Benz", name: "Sprinter VIP", cls: "Executive minibus", seats: "Up to 18 guests", ideal: "Corporate groups · events · tours", position: "40% 60%" },
  { slug: "hiace", make: "Toyota", name: "HiAce", cls: "Comfort van", seats: "Up to 13 guests", ideal: "Group tours · transfers", position: "40% 60%" },
  { slug: "coach", make: "Mercedes-Benz", name: "Tourist Coach", cls: "Large-capacity coach", seats: "Up to 50 guests", ideal: "Large groups · conferences · universities", position: "45% 60%" },
];

const classes: { icon: LucideIcon; title: string }[] = [
  { icon: Car, title: "Standard cars, vans & minibuses" },
  { icon: Armchair, title: "Comfort-class vehicles" },
  { icon: Crown, title: "Premium & luxury vehicles" },
  { icon: Mountain, title: "SUVs & off-road 4×4" },
  { icon: BadgeCheck, title: "Mercedes-Benz, BMW, Land Cruiser, Land Rover & more" },
  { icon: Bus, title: "Coaches & large-capacity buses" },
];

const centralAsia = ["Kazakhstan", "Kyrgyzstan", "Uzbekistan", "Turkmenistan", "Tajikistan"];
const beyond = ["Mongolia", "Georgia", "Iran", "Afghanistan"];

const useCases = [
  "Airport transfers",
  "Business meetings",
  "VIP guests",
  "Corporate events",
  "Embassy delegations",
  "Private tours",
  "Family trips",
  "Weddings",
  "Special occasions",
];

const bookers = ["Individuals", "Families", "Companies", "Organizations", "Embassies", "Universities", "Groups of all sizes"];

const SLIDE_MS = 5000;
const WA_TEXT = "Hi! I'd like to book transportation with Ozge Tourism.";

export function Transport() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.35 });
  const reduce = useReducedMotion();
  // Autoplay only while the showroom is on screen, not hovered, and the
  // visitor hasn't asked for reduced motion.
  const autoplay = !reduce && inView && !hovered;

  const active = fleet[index];
  const go = (i: number) => setIndex((i + fleet.length) % fleet.length);

  return (
    <section id="transport" className="relative overflow-hidden bg-brand-sand py-20 md:py-28">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(224,160,57,0.18),transparent_65%)]" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        {/* ── Intro ─────────────────────────────────────────────────── */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-terracotta/30 bg-brand-terracotta/10 px-3.5 py-1.5 text-[10.5px] uppercase tracking-[0.3em] text-brand-terracotta">
                <Car strokeWidth={1.8} className="h-3 w-3" />
                Transportation · Fleet
              </span>
            </Reveal>
            <h2 className="fluid-h2 mt-6 font-display font-light text-brand-ink">
              <RevealText text="Transportation Services" />
              <span className="block font-serif italic font-normal text-brand-terracotta">
                <RevealText text="across Central Asia & beyond." delay={0.1} />
              </span>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[56ch] text-[15px] leading-relaxed text-brand-charcoal/75 md:text-base">
                Reliable transportation anywhere in Central Asia and beyond — whatever your
                destination, vehicle preference or budget. From standard to comfort, premium and
                luxury vehicles, all with professional drivers, for a journey that is safe,
                comfortable and hassle-free.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-7 space-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[10.5px] uppercase tracking-[0.22em] text-brand-charcoal/50">Central Asia</span>
                  {centralAsia.map((c) => (
                    <span key={c} className="rounded-full border border-brand-charcoal/15 bg-brand-paper px-3 py-1 text-[12.5px] text-brand-charcoal/85">{c}</span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[10.5px] uppercase tracking-[0.22em] text-brand-charcoal/50">& beyond</span>
                  {beyond.map((c) => (
                    <span key={c} className="rounded-full border border-brand-saffron/40 bg-brand-saffron/10 px-3 py-1 text-[12.5px] text-brand-charcoal/85">{c}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:self-end">
            <Reveal delay={0.1}>
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-brand-charcoal/50">Choose the vehicle that suits you</p>
            </Reveal>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {classes.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={0.15 + i * 0.05}>
                    <div className="flex h-full flex-col items-start gap-2.5 rounded-2xl border border-brand-charcoal/10 bg-brand-paper px-3.5 py-3.5 sm:flex-row sm:items-center sm:gap-3.5 sm:px-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-ink text-brand-saffron">
                        <Icon strokeWidth={1.7} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="text-[12.5px] font-medium leading-snug text-brand-ink sm:text-[13.5px]">{c.title}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Showroom ──────────────────────────────────────────────── */}
        <Reveal delay={0.1}>
          <div
            ref={stageRef}
            className="mt-14 md:mt-16"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              className="relative overflow-hidden rounded-3xl bg-[#100d0b]"
              role="region"
              aria-roledescription="carousel"
              aria-label="Our vehicles"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[2/1]">
                {/* All slides stay mounted and cross-fade, so switching never flashes */}
                {fleet.map((v, i) => (
                  <div
                    key={v.slug}
                    aria-hidden={i !== index}
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]",
                      i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    )}
                  >
                    <Image
                      src={`/photos/fleet/${v.slug}.jpg`}
                      alt={`${v.make} ${v.name} — ${v.cls.toLowerCase()}`}
                      fill
                      sizes="(min-width: 1400px) 1320px, 100vw"
                      className="object-cover"
                      style={{ objectPosition: v.position ?? "center" }}
                      priority={i === 0}
                    />
                  </div>
                ))}

                {/* legibility gradients */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent sm:from-black/85 sm:via-black/10" />
                <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/55 via-transparent to-transparent sm:block" />

                {/* counter */}
                <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] tracking-wider text-white/80 backdrop-blur-md md:right-6 md:top-6">
                  {String(index + 1).padStart(2, "0")} / {String(fleet.length).padStart(2, "0")}
                </div>
              </div>

              {/* caption — under the photo on phones, overlaid from tablet up */}
              <div className="relative px-5 pb-6 pt-1 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-8 lg:p-10">
                  <div className="flex items-end justify-between gap-6">
                    <div key={active.slug} className="min-w-0 animate-[fleet-caption_.7s_cubic-bezier(.22,1,.36,1)]">
                      <span className="inline-flex items-center rounded-full bg-brand-saffron px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                        {active.cls}
                      </span>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/60">{active.make}</p>
                      <h3 className="mt-1 font-display text-[28px] font-light leading-[1.05] text-white sm:text-[40px] lg:text-[52px]">
                        {active.name}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-white/80">
                        <span className="inline-flex items-center gap-1.5">
                          <Users strokeWidth={1.8} className="h-4 w-4 text-brand-saffron" />
                          {active.seats}
                        </span>
                        <span className="hidden h-1 w-1 rounded-full bg-white/40 sm:block" />
                        <span>{active.ideal}</span>
                      </div>
                    </div>
                    <div className="hidden shrink-0 gap-2 sm:flex">
                      <button
                        type="button"
                        onClick={() => go(index - 1)}
                        aria-label="Previous vehicle"
                        className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-brand-saffron hover:text-brand-saffron"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(index + 1)}
                        aria-label="Next vehicle"
                        className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-brand-saffron hover:text-brand-saffron"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* progress — its animation end advances the slide, so pausing is exact */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                  {!reduce && (
                    <div
                      key={index}
                      className="h-full origin-left bg-brand-saffron"
                      style={{
                        animation: `fleet-progress ${SLIDE_MS}ms linear forwards`,
                        animationPlayState: autoplay ? "running" : "paused",
                      }}
                      onAnimationEnd={() => go(index + 1)}
                    />
                  )}
                </div>
            </div>

            {/* thumbnails */}
            <div className="-mx-6 mt-3 flex snap-x gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-8 md:overflow-visible md:px-0">
              {fleet.map((v, i) => (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${v.make} ${v.name}`}
                  aria-current={i === index}
                  className={cn(
                    "group relative aspect-[16/10] w-[42%] shrink-0 snap-start overflow-hidden rounded-xl bg-[#100d0b] ring-2 transition-all duration-500 sm:w-[30%] md:w-auto",
                    i === index ? "ring-brand-saffron" : "ring-transparent hover:ring-brand-charcoal/25"
                  )}
                >
                  <Image
                    src={`/photos/fleet/${v.slug}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 170px, 42vw"
                    className={cn(
                      "object-cover transition-all duration-500",
                      i === index ? "opacity-100" : "opacity-55 group-hover:opacity-90"
                    )}
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2 pb-1.5 pt-5 text-left text-[10.5px] font-medium leading-tight text-white">
                    {v.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ── Use cases · who books · contact ───────────────────────── */}
        <div className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="h-full rounded-3xl border border-brand-charcoal/10 bg-brand-paper p-6 md:p-7">
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-brand-terracotta">Perfect for</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {useCases.map((u) => (
                  <span key={u} className="rounded-full bg-brand-mist px-3 py-1.5 text-[12.5px] text-brand-charcoal/85">{u}</span>
                ))}
              </div>
              <p className="mt-5 text-[13.5px] leading-relaxed text-brand-charcoal/70">
                Simply tell us what you need — we arrange the most suitable vehicle for your
                preferences and budget.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-brand-charcoal/10 bg-brand-paper p-6 md:p-7">
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-brand-terracotta">Who can book</p>
              <ul className="mt-4 space-y-2">
                {bookers.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-[14px] text-brand-ink">
                    <span className="h-1.5 w-1.5 rotate-45 bg-brand-saffron" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-ink p-6 text-brand-cream md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 bg-[radial-gradient(circle,rgba(224,160,57,0.25),transparent_70%)]" />
              <p className="relative font-display text-[26px] font-light leading-[1.15] md:text-[30px]">
                Your destination. Your vehicle. Your budget.{" "}
                <span className="font-serif italic text-brand-saffron">We make it happen.</span>
              </p>
              <div className="relative mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={`${site.whatsapp}?text=${encodeURIComponent(WA_TEXT)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="hover"
                  data-cursor-label="Book"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-saffron px-6 py-3 text-[13.5px] font-medium text-brand-ink transition-all duration-500 hover:bg-white"
                >
                  <MessageCircle strokeWidth={1.8} className="h-4 w-4" />
                  Book on WhatsApp
                </a>
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cream/30 px-5 py-3 text-[13.5px] font-medium text-brand-cream/90 transition-all duration-500 hover:border-brand-cream/70 hover:text-brand-cream"
                >
                  <Send strokeWidth={1.8} className="h-4 w-4" />
                  Telegram
                </a>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Transportation request")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cream/30 px-5 py-3 text-[13.5px] font-medium text-brand-cream/90 transition-all duration-500 hover:border-brand-cream/70 hover:text-brand-cream"
                >
                  <Mail strokeWidth={1.8} className="h-4 w-4" />
                  Email
                </a>
              </div>
              <p className="relative mt-5 text-[12.5px] text-brand-cream/55">
                WhatsApp / Telegram {site.phone} · {site.email}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
