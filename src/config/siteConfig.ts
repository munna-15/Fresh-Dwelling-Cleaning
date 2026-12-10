/**
 * Fresh Dwelling Cleaning LLC — client-specific content configuration.
 * Update this file when the business confirms any changes.
 */
export type CleanType = "standard" | "deep" | "airbnb" | "moveInOut";
export type Frequency = "oneTime" | "weekly" | "biWeekly" | "monthly";

export interface SiteConfig {
  businessName: string;
  displayName: string;
  tagline: string;
  secondaryTagline: string;
  phone: string;
  phoneHref: string;
  email: string;
  currency: "$";
  city: string;
  region: string;
  address: string;
  serviceAreas: string[];
  hours: { days: string; time: string }[];
  theme: {
    brand: string;
    brandDark: string;
    accent: string;
    ink: string;
    soft: string;
    paper: string;
  };
  pricing: {
    confirmed: boolean;
    base: Record<CleanType, number>;
    perBedroom: number;
    perBathroom: number;
    frequencyDiscount: Record<Frequency, number>;
  };
  services: {
    title: string;
    blurb: string;
    icon: string;
    from: number;
    big?: boolean;
    includes?: string[];
  }[];
  addOns: { name: string; price: number }[];
  tiers: {
    name: string;
    price: number;
    features: string[];
    popular?: boolean;
  }[];
  checklist: Record<string, string[]>;
  reviews: {
    name: string;
    location: string;
    rating: number;
    text: string;
    service: string;
  }[];
  faqs: { q: string; a: string }[];
  vetting: { title: string; text: string }[];
  gallery: {
    id: string;
    category: "Kitchen" | "Bathroom" | "Living Room" | "Commercial";
    title: string;
    note: string;
  }[];
  rating: { score: string; count: string; source: string };
  stats: { value: string; label: string }[];
  mapCenter: { lat: number; lon: number };
  serviceRadius: string;
  social: {
    instagram: string;
    facebook: string;
    google: string;
    whatsapp: string;
  };
  license: string;
  team: { name: string; role: string; bio: string }[];
}

export const siteConfig: SiteConfig = {
  businessName: "Fresh Dwelling Cleaning LLC",
  displayName: "Fresh Dwelling Cleaning",
  tagline: "Your Peace, Our Clean.",
  secondaryTagline: "Care. Quality. Consistency.",
  phone: "(813) 531-7274",
  phoneHref: "+18135317274",
  email: "info@freshdwellingcleaning.com",
  currency: "$",
  city: "Tampa Bay",
  region: "Tampa Bay, Florida",
  address: "6421 N Florida Ave, Suite D-336, Tampa, FL 33604, United States",
  serviceAreas: [
    "Tampa, FL",
    "St. Petersburg, FL",
    "Clearwater, FL",
    "Brandon, FL",
    "Riverview, FL",
    "Wesley Chapel, FL",
    "Bradenton, FL",
    "Sarasota, FL",
    "Tampa Bay and nearby communities",
  ],
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "6:00 AM – 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  theme: {
    brand: "#168FA1",
    brandDark: "#0D536A",
    accent: "#55C7C5",
    ink: "#102B3B",
    soft: "#EAF5F5",
    paper: "#FAFCFC",
  },
  // The business has not supplied actual rates. Keep estimator in quote-request mode until rates are confirmed.
  pricing: {
    confirmed: false,
    base: { standard: 0, deep: 0, airbnb: 0, moveInOut: 0 },
    perBedroom: 0,
    perBathroom: 0,
    frequencyDiscount: { oneTime: 0, weekly: 0, biWeekly: 0, monthly: 0 },
  },
  services: [
    {
      title: "Standard Residential Cleaning",
      blurb:
        "Reliable cleaning for houses and apartments, available as a one-time visit or a recurring routine.",
      icon: "home",
      from: 0,
      big: true,
      includes: [
        "Weekly, bi-weekly or monthly schedules",
        "One-time home and apartment cleaning",
        "Routine care for everyday living spaces",
      ],
    },
    {
      title: "Deep Cleaning",
      blurb:
        "A detailed top-to-bottom clean for kitchens, bathrooms and the areas that need extra attention.",
      icon: "sparkles",
      from: 0,
      includes: [
        "Detailed kitchen and bathroom cleaning",
        "Baseboards and accessible surfaces",
        "Extra attention to appliances and built-up grime",
      ],
    },
    {
      title: "Airbnb & Vacation Rental Turnovers",
      blurb:
        "Turnover support to help hosts prepare a welcoming, guest-ready space between stays.",
      icon: "bed",
      big: true,
      from: 0,
      includes: [
        "Guest-ready staging",
        "Laundry and linen resets",
        "Supply restocking and photo damage reporting",
      ],
    },
    {
      title: "Move-In / Move-Out Cleaning",
      blurb:
        "A thorough empty-home refresh to help prepare a property for its next chapter.",
      icon: "key",
      from: 0,
      includes: [
        "Inside cabinets and closets by request",
        "Oven and refrigerator cleaning by scope",
        "Move-in and move-out home refresh",
      ],
    },
    {
      title: "Commercial & Office Cleaning",
      blurb:
        "Flexible cleaning support for local offices, studios and retail spaces.",
      icon: "building",
      from: 0,
      includes: [
        "Local offices and studios",
        "Retail and commercial spaces",
        "Scheduling discussed around business needs",
      ],
    },
  ],
  addOns: [],
  tiers: [],
  checklist: {
    Kitchen: [
      "Countertops and surfaces",
      "Sink and fixtures",
      "Appliance exteriors",
      "Floors and visible surfaces",
    ],
    Bathrooms: [
      "Toilet and bathroom surfaces",
      "Shower and tub",
      "Mirrors and fixtures",
      "Bathroom floors",
    ],
    Bedrooms: [
      "Dusting and surface care",
      "Beds and visible furnishings",
      "Floors and accessible areas",
      "Mirrors and glass",
    ],
    "Living Areas": [
      "Furniture and surfaces",
      "Floors and accessible areas",
      "Visible dusting",
      "General room refresh",
    ],
  },
  // No customer review text was independently supplied with a review URL, so no testimonials are fabricated here.
  reviews: [],
  faqs: [
    {
      q: "What areas do you serve?",
      a: "We proudly serve Tampa, St. Petersburg, Clearwater, Brandon, Riverview, Wesley Chapel, Bradenton, Sarasota, and surrounding Tampa Bay communities.",
    },
    {
      q: "What cleaning services do you offer?",
      a: "We offer standard residential cleaning, deep cleaning, Airbnb and vacation rental turnovers, move-in/move-out cleaning, and commercial office cleaning.",
    },
    {
      q: "Do you offer recurring home cleaning?",
      a: "Yes! We offer flexible weekly, bi-weekly, and monthly recurring plans as well as one-time visits tailored to your schedule.",
    },
    {
      q: "Can you prepare an Airbnb or vacation rental between guests?",
      a: "Absolutely. Our turnover service includes guest-ready staging, laundry and linen resets, supply restocking, and photo damage reporting.",
    },
    {
      q: "Are your cleaners insured and background-checked?",
      a: "Yes, every member of our cleaning team is thoroughly background-checked and fully insured for your complete peace of mind.",
    },
    {
      q: "Are cleaning supplies included?",
      a: "Yes, we bring our own professional-grade cleaning supplies. If you have eco-friendly or specific product preferences, just let us know when requesting a quote.",
    },
    {
      q: "What are your business hours?",
      a: "We are open Monday–Friday from 8:00 AM to 6:00 PM, and Saturday from 6:00 AM to 8:00 PM (Closed Sundays).",
    },
    {
      q: "How can I request a quote?",
      a: "Use our 30-second quote builder on this page, call us directly at (813) 531-7274, or email info@freshdwellingcleaning.com.",
    },
  ],
  vetting: [
    {
      title: "Women-owned & local",
      text: "Proudly women-owned and dedicated to serving Tampa Bay homes and hosts.",
    },
    {
      title: "Background-checked & insured",
      text: "Every cleaner is vetted, background-checked, and fully insured.",
    },
    {
      title: "Care, quality & consistency",
      text: "Dependable scheduling and thorough attention to detail on every visit.",
    },
  ],
  gallery: [
    {
      id: "k1",
      category: "Kitchen",
      title: "Kitchen Deep Clean & Sanitization",
      note: "Sanitized countertops, degreased appliances, and sparkling sink fixtures.",
    },
    {
      id: "b1",
      category: "Bathroom",
      title: "Bathroom Refresh & Detailing",
      note: "Scrubbed tile, streak-free glass and mirrors, and sanitized surfaces.",
    },
    {
      id: "l1",
      category: "Living Room",
      title: "Living Area & Floor Care",
      note: "Dust-free surfaces, vacuumed carpets, and freshly mopped floors.",
    },
    {
      id: "c1",
      category: "Commercial",
      title: "Office & Workspace Care",
      note: "Clean, welcoming workspaces ready for your team and clients.",
    },
  ],
  rating: {
    score: "5.0",
    count: "Google rating supplied by the business",
    source: "Google",
  },
  stats: [],
  mapCenter: { lat: 27.9506, lon: -82.4572 },
  serviceRadius: "Tampa Bay and surrounding communities",
  social: {
    instagram: "",
    facebook: "https://www.facebook.com/FreshDwellingCleaningServices/",
    google: "",
    whatsapp: "",
  },
  license: "",
  team: [],
};
