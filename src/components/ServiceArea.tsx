import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import ServiceMap from "./ServiceMap";

export default function ServiceArea() {
  const { lat, lon } = s.mapCenter;
  return (
    <section className="relative isolate overflow-hidden bg-ink py-14 text-white md:py-20">
      <span className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-brand/40 blur-3xl" aria-hidden />
      <span className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-accent/15 blur-3xl" aria-hidden />
      <div className="wrap grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow !text-accent">Service area</p>
          <h2 className="h2 max-w-md !text-4xl md:!text-5xl">A cleaner space across Tampa Bay.</h2>
          <p className="mt-4 max-w-md text-white/70">
            Fresh Dwelling Cleaning serves homes, vacation rentals and businesses across Tampa Bay and nearby communities.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/80">
            {s.serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-accent" />{area}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="#quote" className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
              Ask about your location <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <ServiceMap lat={lat} lon={lon} label="Tampa Bay" sub="Service area overview" />
      </div>
    </section>
  );
}
