import Link from "next/link";
import CountUp from "@/components/CountUp";
import {
  ShieldCheck,
  Users,
  Star,
  Clock,
  Phone,
  Check,
  ClipboardList,
  Sparkles,
  Smile,
} from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import Placeholder from "@/components/Placeholder";
import QuoteCalculator from "@/components/QuoteCalculator";
import HomeSlider from "@/components/HomeSlider";
import ServiceShowcase from "@/components/ServiceShowcase";
import ServiceArea from "@/components/ServiceArea";
import Reviews from "@/components/Reviews";

const proof = [
  [Star, `${s.rating.score} ★`, "Google rated in Tampa Bay"],
  [Users, "Women-owned", "Local cleaning business"],
  [ShieldCheck, "Insured team", "Background-checked cleaners"],
  [Clock, "6 days a week", "Monday–Saturday"],
] as const;
const steps = [
  [ClipboardList, "Tell us about your space", "Share your property type, location and the cleaning service you need."],
  [Sparkles, "Discuss the details", "The team can review your requirements, preferred schedule and service scope."],
  [Smile, "Enjoy a fresher space", "Arrange the cleaning details directly with Fresh Dwelling Cleaning."],
] as const;
export default function Home() {
  const city = s.city.split(",")[0];
  return (
    <main>
      {/* HERO: photo + diagonal second photo (desktop), one headline, two actions */}
      <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
        <Placeholder
          file="hero"
          priority
          tone="dark"
          corner
          name="Bright modern living room, cleaner finishing up"
          size="1920x1080px"
          ratio=""
          className="!absolute inset-0 -z-10 !h-full !rounded-none"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10"
          aria-hidden
        />
        {/* Right panel, diagonal edge: a thin light edge layer, then the photo clipped just inside it */}
        <div
          className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] bg-white/80 [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)] lg:block"
          aria-hidden
        />
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] [clip-path:polygon(calc(20%_+_6px)_0,100%_0,100%_100%,6px_100%)] lg:block">
          <Placeholder
            file="hero-2"
            priority
            tone="dark"
            corner
            name="Close-up of a sparkling clean surface"
            size="1200x1400px"
            ratio=""
            className="!absolute inset-0 !h-full !rounded-none"
          />
        </div>
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-transparent to-ink/35"
          aria-hidden
        />
        <div className="wrap w-full pb-40 pt-44 md:pb-52 md:pt-52">
          <h1 className="rise max-w-3xl font-display [text-shadow:0_2px_28px_rgba(10,27,42,.5)] text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.05] tracking-tight lg:max-w-xl">
            Tampa Bay’s  Home & Airbnb Cleaning Team
          </h1>
          <p
            className="rise mt-5 max-w-md text-base text-white md:text-lg [text-shadow:0_1px_16px_rgba(10,27,42,.55)]"
            style={{ animationDelay: ".15s" }}
          >
            Reliable, women-owned cleaning care for homes, vacation rentals and local businesses. Clear quotes, thoughtful service and a team described as insured and background-checked.
          </p>
          <div
            className="rise mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: ".3s" }}
          >
            <a href="#quote" className="btn-primary px-7 py-3.5 text-base">
              Get a Free Quote
            </a>
            <a
              href="#work"
              className="btn-outline-light bg-ink/30 px-7 py-3.5 text-base backdrop-blur-sm"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* PROOF CARD: half over the hero, half over a light statement band */}
      <section id="about" className="relative flow-root bg-soft/50">
        <div className="wrap relative z-10 -mt-24 md:-mt-32">
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_30px_80px_-30px_rgba(10,27,42,.45)] lg:grid-cols-4">
            {proof.map(([I, h, sub], n) => (
              <li
                key={h}
                className={`p-5 md:p-7 ${n % 2 ? "border-l border-ink/10" : ""} ${n > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${n > 0 ? "lg:border-l lg:border-ink/10" : ""}`}
              >
                <span className="inline-flex rounded-xl bg-brand/10 p-2.5 text-brand">
                  <I size={20} />
                </span>
                <p className="mt-4 font-display text-lg font-light leading-tight md:text-2xl">
                  {I === Star ? <CountUp value={h} /> : h}
                </p>
                <p className="mt-1 text-sm text-ink/60">{sub}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap pb-16 pt-14 md:pb-20 md:pt-20">
          <p className="max-w-5xl font-display text-3xl font-light leading-[1.2] tracking-tight md:text-5xl">
            Your Peace, Our Clean. Fresh Dwelling Cleaning brings care, quality and consistency to homes, vacation rentals and businesses across Tampa Bay.
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-y-10 border-t border-ink/15 pt-10 md:grid-cols-4">
            {s.stats.map((x) => (
              <div key={x.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-sm text-ink/60">{x.label}</dt>
                <dd className="font-display text-5xl font-light text-brand-dark md:text-6xl">
                  <CountUp value={x.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICES: image-led tiles */}
      <section id="services" className="relative isolate text-white [clip-path:inset(0)]">
        <Placeholder
          file="services-bg"
          tone="dark"
          corner
          name="Bright, calm interior detail (fixed backdrop)"
          size="1920x1080px"
          ratio=""
          className="!absolute inset-0 -z-10 !h-full !rounded-none lg:!fixed"
        />
        <div className="absolute inset-0 -z-10 bg-ink/70 lg:fixed" aria-hidden />
        <div className="wrap section">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <p className="eyebrow !text-accent">What we clean</p>
              <h2 className="h2 max-w-2xl">Cleaning that fits your home, rental or business.</h2>
            </div>
            <div className="max-w-sm">
              <p className="text-white/75">
                Explore five services—from recurring home cleaning and detailed deep cleans to vacation rental turnovers, move-out refreshes and office care.
              </p>
              <Link href="#services" className="btn-outline-light mt-5">
                Explore services
              </Link>
            </div>
          </div>
          <div className="mt-10 md:mt-14">
            <ServiceShowcase />
          </div>
        </div>
      </section>

      {/* PROCESS: three steps, light cards */}
      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="h2 max-w-xl">A straightforward way to arrange your clean.</h2>
            </div>
            <a href="#quote" className="btn-dark">
              Request a quote
            </a>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(([I, t, d], i) => (
              <li
                key={t}
                className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-white p-7 shadow-layered transition duration-300 hover:-translate-y-1 md:p-8"
              >
                <span
                  className="pointer-events-none absolute -right-3 -top-8 select-none font-display text-[9rem] font-light leading-none text-brand/[.07]"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
                  <I size={22} />
                </span>
                <h3 className="relative mt-6 font-display text-2xl font-light">{t}</h3>
                <p className="relative mt-2 text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RESULTS: real before/after */}
      <section id="work" className="section bg-soft">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="eyebrow">Our work</p>
            <h2 className="h2">Results you can see.</h2>
            <p className="mt-5 max-w-md text-lg text-ink/70">
              Explore illustrative before-and-after cleaning visuals. These sample images should be replaced with Fresh Dwelling Cleaning's own project photos before the website goes live.
            </p>
            <ul className="mt-6 space-y-3 text-ink/80">
              {["Residential and apartment cleaning", "Vacation rental and Airbnb turnovers", "Move-in, move-out and office cleaning"].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-accent" />
                  {x}
                </li>
              ))}
            </ul>
            <Link href="#work" className="btn-dark mt-9">
              Explore examples
            </Link>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white p-3 shadow-layered md:p-5">
            <HomeSlider />
          </div>
        </div>
      </section>

      {/* QUOTE REQUEST (contact the team for a custom quote) */}
      <section className="section">
        <div className="wrap">
          <div
            id="quote"
            className="relative scroll-mt-28 overflow-hidden rounded-[2rem] bg-ink p-6 text-white md:p-10 lg:p-14"
          >
            <span className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/50 blur-3xl" aria-hidden />
            <span className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" aria-hidden />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <p className="eyebrow !text-accent">Request a quote</p>
                <h2 className="h2">Build your quote request in about 30 seconds.</h2>
                <ul className="mt-8 space-y-4 text-white/80">
                  {[
                    "Choose your cleaning service and home size",
                    "Share your preferred schedule and ZIP code",
                    "The team will confirm your quote—no invented online prices",
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-accent" />
                      {x}
                    </li>
                  ))}
                </ul>
                <a href={`tel:${s.phoneHref}`} className="btn-outline-light mt-9">
                  <Phone size={16} />
                  Prefer to talk? {s.phone}
                </a>
              </div>
              <div className="text-ink">
                <QuoteCalculator />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE AREA: content left, dotted half-earth right */}
      <div id="areas"><ServiceArea /></div>

      {/* REVIEWS */}
      <div id="reviews"><Reviews /></div>

      <section id="faq" className="section">
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow">Good to know</p>
            <h2 className="h2 mb-8">Frequently asked questions.</h2>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {s.faqs.slice(0, 6).map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{item.q}<span className="text-brand">+</span></summary>
                  <p className="mt-3 max-w-2xl text-ink/70">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA over photo */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Placeholder
          file="cta"
          tone="dark"
          corner
          name="Calm, finished room with morning light"
          size="1920x800px"
          ratio=""
          className="!absolute inset-0 -z-10 !h-full !rounded-none"
        />
        <div className="absolute inset-0 -z-10 bg-ink/70" aria-hidden />
        <div className="wrap py-24 text-center md:py-32">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-light leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            Your peace. Our clean.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="#quote" className="btn-primary">
              Request a quote
            </Link>
            <a href={`tel:${s.phoneHref}`} className="btn-outline-light">
              <Phone size={16} />
              {s.phone}
            </a>
          </div>
          <p className="mt-6 text-sm text-white/60">Call (813) 531-7274 or email info@freshdwellingcleaning.com.</p>
        </div>
      </section>
    </main>
  );
}
