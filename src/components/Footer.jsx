import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Orbit,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ArrowUp,
  Send,
  CheckCircle2,
  Globe,
} from "lucide-react";

const FacebookIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.5v3.2h2.7V22h3.3z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

const socialIconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  website: Globe,
};

// Default fallback data (matches the exact JSON shape your Admin Dashboard API can return later)
const defaultFooterData = {
  brand: {
    name: "STELLAR ACADEMY",
    tagline: "School & Higher Education",
    logoUrl: "", // Admin Dashboard can upload a light/white footer logo URL here
    description:
      "Empowering curious minds through globally accredited programmes, hands-on research laboratories, and a vibrant student-led campus community.",
    accreditationNote:
      "In Academic Partnership with London Metropolitan University, UK",
  },
  newsletter: {
    eyebrow: "Campus Orbit Dispatch",
    title: "Stay Updated on Admissions & Campus Milestones",
    placeholder: "Enter your email address",
    buttonLabel: "Subscribe",
    successMessage: "Subscribed! You'll receive our next campus digest.",
  },
  linkGroups: [
    {
      id: "fg-1",
      heading: "Academics",
      links: [
        { id: "l1", label: "A-Level / +2 Programmes", to: "/academics" },
        { id: "l2", label: "BSc (Hons) Computing & AI", to: "/academics" },
        { id: "l3", label: "BA (Hons) Business & Finance", to: "/academics" },
        { id: "l4", label: "MSc Information Technology", to: "/academics" },
        { id: "l5", label: "Faculty & Research", to: "/faculty" },
      ],
    },
    {
      id: "fg-2",
      heading: "Admissions & Campus",
      links: [
        { id: "l6", label: "Apply for 2026–2027 Intake", to: "/admissions" },
        { id: "l7", label: "Scholarship Programmes", to: "/admissions" },
        { id: "l8", label: "News & Events", to: "/events" },
        { id: "l9", label: "Digital Library & Labs", to: "/library" },
        { id: "l10", label: "Book a Campus Tour", to: "/contact" },
      ],
    },
  ],
  contact: {
    heading: "Main Campus",
    address: "Academic Ring Road, Lalitpur, Bagmati Province, Nepal",
    phone: "+977 01-5550192",
    email: "admissions@stellaracademy.edu.np",
    hours: "Sun – Fri: 7:30 AM – 5:00 PM",
  },
  socials: [
    { id: "s1", platform: "facebook", label: "Facebook", url: "#" },
    { id: "s2", platform: "instagram", label: "Instagram", url: "#" },
    { id: "s3", platform: "linkedin", label: "LinkedIn", url: "#" },
    { id: "s4", platform: "youtube", label: "YouTube", url: "#" },
  ],
  legalLinks: [
    { id: "leg-1", label: "Privacy Policy", to: "/contact" },
    { id: "leg-2", label: "Academic Policies", to: "/academics" },
    { id: "leg-3", label: "Student Handbook", to: "/library" },
  ],
  copyrightText: "Stellar Academy. All rights reserved.",
};

export default function Footer({ footerData = defaultFooterData }) {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const brand = { ...defaultFooterData.brand, ...footerData?.brand };
  const newsletter = {
    ...defaultFooterData.newsletter,
    ...footerData?.newsletter,
  };
  const linkGroups =
    footerData?.linkGroups && footerData.linkGroups.length > 0
      ? footerData.linkGroups
      : defaultFooterData.linkGroups;
  const contact = { ...defaultFooterData.contact, ...footerData?.contact };
  const socials = footerData?.socials ?? defaultFooterData.socials;
  const legalLinks = footerData?.legalLinks ?? defaultFooterData.legalLinks;
  const copyrightText =
    footerData?.copyrightText ?? defaultFooterData.copyrightText;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 overflow-hidden border-t border-slate-800/80 bg-slate-950 text-slate-300">
      {/* ---------------- CELESTIAL ORBITAL HORIZON BACKDROP ---------------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top Solar Eclipse Corona Glow */}
        <div className="absolute left-1/2 top-0 h-70 w-190 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/15 blur-3xl" />

        {/* Concentric Deep-Space Orbital Rings */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-130 w-130 animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-white/8 md:h-185 md:w-185">
            <span className="absolute bottom-6 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-220 w-220 -translate-x-1/2 -translate-y-1/2 animate-[spin_140s_linear_infinite_reverse] rounded-full border border-dotted border-white/[0.07] md:h-295 md:w-295">
            <span className="absolute right-24 bottom-32 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
          </div>
        </div>

        {/* Subtle Starlight Dots */}
        <span className="absolute left-[12%] top-[28%] h-1 w-1 rounded-full bg-amber-300/60" />
        <span className="absolute right-[15%] top-[36%] h-1.5 w-1.5 rounded-full bg-sky-400/50" />
        <span className="absolute left-[28%] bottom-[22%] h-1 w-1 rounded-full bg-white/30" />
        <span className="absolute right-[24%] bottom-[18%] h-1 w-1 rounded-full bg-amber-400/50" />
      </div>

      {/* Top Solar Horizon Hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-linear-to-r from-transparent via-amber-500/50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------------- TOP NEWSLETTER / BULLETIN BAR ---------------- */}
        <div className="border-b border-white/10 py-10 md:py-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              {newsletter.eyebrow && (
                <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
                  <Orbit className="h-3.5 w-3.5" />
                  <span>{newsletter.eyebrow}</span>
                </div>
              )}
              <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                {newsletter.title}
              </h3>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-xs font-medium text-emerald-300 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>{newsletter.successMessage}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  aria-label="Email address for campus updates"
                  className="h-11 flex-1 rounded-full border border-white/15 bg-slate-900/90 px-4 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                />
                <Button
                  type="submit"
                  className="h-11 rounded-full bg-amber-500 px-6 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:bg-amber-400"
                >
                  <span>{newsletter.buttonLabel}</span>
                  <Send className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* ---------------- MAIN 4-COLUMN FOOTER DIRECTORY ---------------- */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 (4 cols): Brand Identity & Socials */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <>
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-amber-400/50 bg-amber-500/10 text-amber-400">
                    <Orbit className="h-5 w-5" />
                    <span className="absolute -top-0.5 right-0.5 h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                  </div>
                  <div>
                    <span className="block text-base font-extrabold tracking-wider text-white">
                      {brand.name}
                    </span>
                    {brand.tagline && (
                      <span className="block text-[11px] font-medium tracking-wide text-slate-400">
                        {brand.tagline}
                      </span>
                    )}
                  </div>
                </>
              )}
            </Link>

            {brand.description && (
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
                {brand.description}
              </p>
            )}

            {brand.accreditationNote && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-[11px] font-medium text-amber-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>{brand.accreditationNote}</span>
              </div>
            )}

            {/* Social Links */}
            {socials && socials.length > 0 && (
              <div className="mt-6 flex items-center gap-2.5">
                {socials.map((item, idx) => {
                  const Icon =
                    socialIconMap[item.platform?.toLowerCase()] || Globe;
                  return (
                    <a
                      key={item.id || idx}
                      href={item.url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label || item.platform}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/4 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-amber-500/10 hover:text-amber-400"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columns 2 & 3 (4 cols total): Dynamic Navigation Groups */}
          {linkGroups.map((group, gIdx) => (
            <div key={group.id || gIdx} className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">
                {group.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {(group.links || []).map((link, lIdx) => (
                  <li key={link.id || lIdx}>
                    <Link
                      to={link.to || "/"}
                      className="group inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-amber-400 sm:text-sm"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4 (4 cols): Campus Location, Contact & Hours */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              {contact.heading}
            </h4>

            <ul className="mt-4 space-y-3 text-xs text-slate-400 sm:text-sm">
              {contact.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{contact.address}</span>
                </li>
              )}
              {contact.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.hours && (
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{contact.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* ---------------- BOTTOM COPYRIGHT & BACK-TO-TOP BAR ---------------- */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {copyrightText}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {legalLinks.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={item.to || "/"}
                className="transition-colors hover:text-amber-400"
              >
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/4 px-3.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-all hover:border-amber-400/50 hover:text-amber-400"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
