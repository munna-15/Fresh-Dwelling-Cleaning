"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";

const serviceOptions = [
  "Standard Residential Cleaning",
  "Deep Cleaning",
  "Airbnb & Vacation Rental Turnover",
  "Move-In / Move-Out Cleaning",
];
const frequencyOptions = ["One-time", "Weekly", "Bi-weekly", "Monthly"];

export default function QuoteCalculator() {
  const [service, setService] = useState(serviceOptions[0]);
  const [bedrooms, setBedrooms] = useState("2");
  const [bathrooms, setBathrooms] = useState("2");
  const [frequency, setFrequency] = useState("One-time");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");

  const ready = useMemo(
    () => name.trim().length > 1 && phone.trim().length >= 7 && /^\d{5}(?:-\d{4})?$/.test(zip.trim()),
    [name, phone, zip],
  );

  const submit = () => {
    const subject = encodeURIComponent("Cleaning quote request — Fresh Dwelling Cleaning");
    const body = encodeURIComponent(
      `Hello Fresh Dwelling Cleaning,\\n\\nI'd like to request a cleaning quote.\\n\\nName: ${name}\\nPhone: ${phone}\\nZIP code: ${zip}\\nService: ${service}\\nBedrooms: ${bedrooms}\\nBathrooms: ${bathrooms}\\nFrequency: ${frequency}\\n\\nPlease contact me to confirm availability and pricing.\\n\\nThank you.`,
    );
    window.location.href = `mailto:${s.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="card p-6 shadow-layered md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">30-second quote request</p>
          <h3 className="font-display text-3xl font-light">Tell us about your space.</h3>
        </div>
        <span className="rounded-2xl bg-brand/10 p-3 text-brand"><Mail size={22} /></span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">
        Choose a few details and send your request. The team will confirm the service scope and price directly—online rates have not been supplied.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold sm:col-span-2">
          Cleaning service
          <select className="input mt-1.5 font-normal" value={service} onChange={(e) => setService(e.target.value)}>
            {serviceOptions.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Bedrooms
          <select className="input mt-1.5 font-normal" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
            {["1", "2", "3", "4", "5+"].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Bathrooms
          <select className="input mt-1.5 font-normal" value={bathrooms} onChange={(e) => setBathrooms(e.target.value)}>
            {["1", "2", "3", "4", "5+"].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Cleaning frequency
          <select className="input mt-1.5 font-normal" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            {frequencyOptions.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Your name
          <input className="input mt-1.5 font-normal" autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">
          Phone number
          <input className="input mt-1.5 font-normal" autoComplete="tel" type="tel" placeholder="(813) 555-0123" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          ZIP code
          <input className="input mt-1.5 font-normal" inputMode="numeric" autoComplete="postal-code" maxLength={10} placeholder="e.g. 33604" value={zip} onChange={(e) => setZip(e.target.value)} />
        </label>
      </div>

      <div className="mt-5 rounded-2xl bg-soft p-4">
        <p className="text-sm font-semibold text-ink">Your estimate</p>
        <p className="mt-1 font-display text-2xl font-light text-brand-dark">Custom quote from the team</p>
        <p className="mt-1 text-xs leading-relaxed text-ink/65">No sample price is shown until Fresh Dwelling Cleaning confirms its actual rates.</p>
      </div>

      <button type="button" disabled={!ready} onClick={submit} className="btn-dark mt-5 w-full justify-center disabled:cursor-not-allowed disabled:opacity-40">
        Send quote request <ArrowUpRight size={17} />
      </button>
      <a href={`tel:${s.phoneHref}`} className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-brand-dark">
        <Phone size={15} /> Or call {s.phone}
      </a>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/50">This opens your email app with the request details pre-filled. It does not submit a booking or charge you.</p>
    </div>
  );
}
