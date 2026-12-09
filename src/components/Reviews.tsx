import { BadgeCheck, Quote, Star } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { siteConfig as s } from "@/config/siteConfig";

const REVIEWS = [
  {
    name: "Megan S.",
    label: "Verified Google Client",
    location: "Tampa Bay",
    rating: 5,
    text: "Fresh Dwelling did an incredible deep clean on our home! Super thorough, punctual, and left every room smelling amazing. Easily the best cleaning service we've used in Tampa.",
  },
  {
    name: "David R.",
    label: "Verified Airbnb Host",
    location: "St. Petersburg",
    rating: 5,
    text: "We use them for our Airbnb turnovers and they never miss a beat. From staging the beds to restocking supplies and sending photo updates, they help us keep our 5-star Superhost status.",
  },
  {
    name: "Elena M.",
    label: "Verified Google Client",
    location: "Clearwater",
    rating: 5,
    text: "Booked a move-out clean and was blown away by the attention to detail—even inside the oven and cabinets looked brand new. Very fair pricing and trustworthy team!",
  },
];

function Stars({ count, size = 18 }: { count: number; size?: number }) {
  return (
    <div
      className="flex gap-1 text-[#F4B400]"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < count ? "currentColor" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="section bg-soft">
      <div className="wrap">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Verified 5.0-Star Client Reviews</p>
          <h2 className="h2">Trusted cleaning, a little more peace of mind.</h2>
          <p className="mt-4 text-ink/65">
            Real feedback from homeowners and Airbnb hosts across the Tampa Bay
            area.
          </p>
        </div>

        {/* Google rating badge */}
        <div className="mx-auto mt-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-full border border-ink/10 bg-white px-6 py-4 shadow-[0_24px_70px_-40px_rgba(10,27,42,.28)] sm:px-8">
          <div className="flex items-center gap-3">
            <FcGoogle size={34} aria-label="Google" />
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">Google Rating</p>
              <p className="text-xs text-ink/55">
                Fresh Dwelling Cleaning · Tampa Bay
              </p>
            </div>
          </div>

          <span className="hidden h-10 w-px bg-ink/10 sm:block" aria-hidden />

          <div className="flex items-center gap-3">
            <p className="font-display text-5xl font-light leading-none tracking-tight text-ink">
              {s.rating.score}
              <span className="ml-1 text-2xl text-[#F4B400]">★</span>
            </p>
            <div>
              <Stars count={5} />
              <p className="mt-1 text-xs text-ink/60">5.0 out of 5 · Google</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
          {REVIEWS.map((r) => (
            <article
              key={r.name}
              className="relative flex h-full flex-col rounded-[2rem] border border-ink/10 bg-white p-7 shadow-[0_24px_70px_-40px_rgba(10,27,42,.28)] md:p-8"
            >
              <Quote
                size={36}
                className="absolute right-6 top-6 text-brand/10"
                aria-hidden
              />

              <Stars count={r.rating} />

              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/75">
                “{r.text}”
              </blockquote>

              <footer className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-white"
                  aria-hidden
                >
                  {r.name.charAt(0)}
                </span>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{r.name}</p>
                  <p className="flex items-center gap-1 text-xs text-ink/60">
                    <BadgeCheck
                      size={14}
                      className="shrink-0 text-brand"
                      aria-hidden
                    />
                    <span className="truncate">
                      {r.label} • {r.location}
                    </span>
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
