"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import { icons } from "./icons";
import Placeholder from "./Placeholder";

const SHOW = 5;
const EASE = "cubic-bezier(.22,.8,.24,1)";

// Extension lagbe na: Placeholder nijei webp, png, jpg, jpeg, avif ... try kore.
// Prothom name age try hobe, na pele porer name.
const SERVICE_IMAGES: string[][] = [
  ["service-1", "service-01"],
  ["service-2", "service-02"],
  ["service-3", "service-03"],
  ["service-4", "service-04"],
  ["service-5", "service-05"],
];

export default function ServiceShowcase() {
  const list = s.services.slice(0, SHOW);
  const [active, setActive] = useState(0);

  const tracks = list.map((_, i) => (i === active ? "5fr" : "1fr")).join(" ");

  return (
    <div
      className="grid h-[660px] grid-rows-[var(--t)] gap-3 lg:h-[600px] lg:grid-cols-[var(--t)] lg:grid-rows-1 lg:gap-4"
      style={{
        ["--t" as string]: tracks,
        transition: `grid-template-rows .8s ${EASE}, grid-template-columns .8s ${EASE}`,
      }}
    >
      {list.map((v, i) => {
        const on = i === active;
        const I = icons[v.icon];
        const images = SERVICE_IMAGES[i] ?? [`service-${i + 1}`];

        return (
          <article
            key={v.title}
            tabIndex={0}
            aria-expanded={on}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className="group relative isolate min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[1.75rem] bg-ink text-white shadow-[0_30px_70px_-35px_rgba(0,0,0,.7)] outline-none focus-visible:ring-2 focus-visible:ring-accent lg:rounded-[2rem]"
          >
            {/* Background image */}
            <Placeholder
              file={images[0]}
              alternatives={images.slice(1)}
              name={v.title}
              size="1200x900px"
              ratio=""
              corner
              className={`!absolute inset-0 z-0 !h-full !rounded-none will-change-transform transition-transform duration-[1200ms] ease-out ${
                on ? "scale-100" : "scale-110"
              }`}
            />

            {/* Image overlay */}
            <div
              className={`absolute inset-0 z-10 transition-colors duration-700 ${
                on
                  ? "bg-gradient-to-t from-ink/90 via-ink/15 to-ink/5"
                  : "bg-ink/55 group-hover:bg-ink/40"
              }`}
              aria-hidden
            />

            {/* Collapsed state (overlay er upore, active hole fade out) */}
            <div
              className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
                on ? "opacity-0" : "opacity-100 delay-300"
              }`}
              aria-hidden={on}
            >
              {/* Mobile: horizontal row */}
              <div className="flex h-full items-center gap-3 px-5 lg:hidden">
                <span className="font-display text-sm tracking-[.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="flex-1 truncate font-display text-xl font-light">
                  {v.title}
                </span>

                <ArrowUpRight size={18} className="shrink-0 text-white/70" />
              </div>

              {/* Desktop: vertical strip */}
              <div className="hidden h-full flex-col items-center justify-between py-7 lg:flex">
                <span className="font-display text-sm tracking-[.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="rotate-180 font-display text-2xl font-light [text-orientation:mixed] [writing-mode:vertical-rl]">
                  {v.title}
                </span>

                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 backdrop-blur-md">
                  <I size={18} />
                </span>
              </div>
            </div>

            {/* Expanded state */}
            <div
              className={`absolute bottom-0 left-0 z-30 w-full p-5 transition duration-500 lg:w-[500px] lg:p-8 ${
                on
                  ? "translate-y-0 opacity-100 delay-300"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-ink">
                  <I size={22} />
                </span>

                <span className="font-display text-sm tracking-[.18em] text-white/70">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(list.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-light leading-tight lg:text-4xl">
                {v.title}
              </h3>

              <p className="mt-2 max-w-md text-white/80">{v.blurb}</p>

              <ul className="mt-5 hidden space-y-2 text-sm text-white/85 lg:block">
                {v.includes?.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check
                      size={16}
                      strokeWidth={3}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    {x}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between gap-4 lg:mt-6">
                <p className="text-sm text-white/75">Custom quote available</p>

                <Link
                  href="#quote"
                  tabIndex={on ? 0 : -1}
                  className="btn-primary !px-5 lg:!px-6"
                >
                  Ask about this service
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
