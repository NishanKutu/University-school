import * as React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Award, Sparkles, Building2 } from "lucide-react";

// Default fallback data (matches the exact JSON shape your Admin Dashboard API can return later)
const defaultPartnerData = {
  eyebrow: "Global Academic Alliance",
  title: "University Partner",
  description:
    "Our partner university's mission is to transform lives through the power of education — welcoming students from all backgrounds and empowering them to achieve global career success through internationally accredited degrees.",
  partners: [
    {
      id: "partner-1",
      tabLabel: "London Metropolitan University",
      name: "LONDON METROPOLITAN UNIVERSITY",
      subLabel: "United Kingdom • Official Academic Partner",
      logoUrl: "", // Admin Dashboard can upload a transparent PNG/SVG logo URL here
      secondaryBadge: {
        title: "STUDENT FAVORITE",
        subtitle: "Global Choice Award",
      },
      rankings: [
        {
          id: "r1",
          metric: "601–800th",
          label: "World University Rankings",
          source: "Times Higher Education",
          highlight: false,
        },
        {
          id: "r2",
          metric: "Top 10",
          label: "Teaching Quality & Student Experience",
          source: "The Times & Sunday Times",
          highlight: false,
        },
        {
          id: "r3",
          metric: "Runner Up",
          label: "University of the Year",
          source: "THE Awards",
          highlight: false,
        },
        {
          id: "r4",
          metric: "1st",
          label: "In the UK for Student Progression",
          source: "HESA Graduate Outcomes",
          highlight: true,
        },
        {
          id: "r5",
          metric: "Top 50",
          label: "UK University Overall",
          source: "Guardian University Guide",
          highlight: true,
        },
        {
          id: "r6",
          metric: "5th",
          label: "In the UK for Teaching Excellence",
          source: "National Student Survey",
          highlight: false,
        },
        {
          id: "r7",
          metric: "Top 10",
          label: "UK University for Social Inclusion",
          source: "Good University Guide",
          highlight: true,
        },
        {
          id: "r8",
          metric: "Top 10",
          label: "Modern University in London",
          source: "Complete University Guide",
          highlight: true,
        },
        {
          id: "r9",
          metric: "Top 20",
          label: "UK University for Student Satisfaction",
          source: "NSS Annual Report",
          highlight: false,
        },
        {
          id: "r10",
          metric: "Top 25%",
          label: "Research Impact & Innovation",
          source: "REF Assessment",
          highlight: true,
        },
      ],
      footnote:
        "*These rankings refer to on-campus provision at our partner university.",
      links: [
        {
          id: "l1",
          label: "ABOUT UNIVERSITY",
          to: "/academics",
        },
        {
          id: "l2",
          label: "COLLABORATIVE PARTNERSHIPS",
          to: "/admissions",
        },
      ],
      campusImage: {
        url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80",
        alt: "Partner University Main Architectural Campus",
        caption: "International Partner Campus • Dual-Degree Academic Pathway",
      },
    },
  ],
};

// Elegant top-right solar orbit curve entering from the right edge
const PARTNER_ORBIT_ARC =
  "M 620 -10 C 560 95, 420 120, 310 75 C 210 35, 120 110, 35 195";

export default function PartnerSection({ partnerData = defaultPartnerData }) {
  const sectionRef = React.useRef(null);
  const targetProgressRef = React.useRef(0);
  const smoothProgressRef = React.useRef(0);
  const [drawProgress, setDrawProgress] = React.useState(0);

  const eyebrow = partnerData?.eyebrow ?? defaultPartnerData.eyebrow;
  const title = partnerData?.title ?? defaultPartnerData.title;
  const description =
    partnerData?.description ?? defaultPartnerData.description;
  const partners =
    partnerData?.partners && partnerData.partners.length > 0
      ? partnerData.partners
      : defaultPartnerData.partners;

  const [activePartnerIdx, setActivePartnerIdx] = React.useState(0);
  const activePartner = partners[activePartnerIdx] || partners[0];

  // Scroll-linked drawing for the top-right solar arc
  React.useEffect(() => {
    let frameId;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startTrigger = windowHeight * 0.88;
      const endTrigger = windowHeight * 0.25;
      const raw =
        (startTrigger - rect.top) / Math.max(1, startTrigger - endTrigger);
      targetProgressRef.current = Math.min(1, Math.max(0, raw));
    };

    const animate = () => {
      const diff = targetProgressRef.current - smoothProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        smoothProgressRef.current += diff * 0.07;
        setDrawProgress(smoothProgressRef.current);
      }
      frameId = requestAnimationFrame(animate);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent pt-12 pb-0 md:pt-20"
    >
      {/* ---------------- TOP-RIGHT SCROLL-DRAWN SOLAR ARC ---------------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 w-85 sm:w-120 md:w-150"
      >
        <svg viewBox="0 0 600 220" fill="none" className="h-auto w-full">
          <defs>
            <linearGradient
              id="partnerSolarArc"
              x1="100%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#d97706" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#64748b" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Subtle dashed guide track */}
          <path
            d={PARTNER_ORBIT_ARC}
            stroke="currentColor"
            className="text-foreground/8"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />

          {/* Scroll-drawn metallic amber-slate arc */}
          <path
            d={PARTNER_ORBIT_ARC}
            stroke="url(#partnerSolarArc)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            style={{
              strokeDashoffset: 1 - drawProgress,
            }}
          />
        </svg>
      </div>

      {/* ---------------- MAIN CONTENT CONTAINER ---------------- */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header (Left-aligned) */}
        <div className="max-w-2xl">
          {eyebrow && (
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>
          )}

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          {/* Optional Multi-Partner Switcher (Automatically appears if Admin adds >1 partner) */}
          {partners.length > 1 && (
            <div
              role="tablist"
              aria-label="Academic partners"
              className="mt-6 inline-flex flex-wrap gap-2 rounded-full border border-border bg-card/80 p-1.5 backdrop-blur-md"
            >
              {partners.map((partner, idx) => {
                const isActive = idx === activePartnerIdx;
                return (
                  <button
                    key={partner.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePartnerIdx(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-foreground text-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {partner.tabLabel || partner.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ---------------- TWO-COLUMN LOGOS + RANKING GRID ---------------- */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (4 cols): Partner University Emblem & Secondary Badge */}
          <div className="flex flex-col items-start justify-center gap-6 lg:col-span-4">
            {/* Secondary Recognition Badge (e.g., Student Favorite) */}
            {activePartner.secondaryBadge && (
              <div className="inline-flex items-center gap-3 rounded-2xl border border-amber-500/25 bg-card/85 px-4 py-3 shadow-sm backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                    {activePartner.secondaryBadge.title}
                  </p>
                  {activePartner.secondaryBadge.subtitle && (
                    <p className="text-[11px] text-muted-foreground">
                      {activePartner.secondaryBadge.subtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Main Partner University Logo / Crest Card */}
            <div className="w-full rounded-2xl border border-border/80 bg-card/85 p-6 shadow-sm backdrop-blur-md">
              {activePartner.logoUrl ? (
                <img
                  src={activePartner.logoUrl}
                  alt={activePartner.name}
                  className="max-h-20 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-4">
                  {/* Solar Sunburst Academic Crest Fallback when no logo image is uploaded yet */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-dashed border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Building2 className="h-6 w-6" />
                    <span className="absolute -top-0.5 right-1 h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold tracking-wide text-foreground sm:text-lg">
                      {activePartner.name}
                    </h3>
                    {activePartner.subLabel && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {activePartner.subLabel}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (8 cols): 5x2 Ranking & Accreditation Matrix */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {(activePartner.rankings || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className={`group flex flex-col justify-between rounded-xl border p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md backdrop-blur-md ${
                    item.highlight
                      ? "border-slate-800/80 bg-slate-900 text-white dark:border-amber-500/30 dark:bg-slate-900/95"
                      : "border-border/80 bg-card/85 text-foreground"
                  }`}
                >
                  <div>
                    <p
                      className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                        item.highlight
                          ? "text-amber-400"
                          : "text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400"
                      }`}
                    >
                      {item.metric}
                    </p>
                    <p
                      className={`mt-1 text-[11px] font-medium leading-snug ${
                        item.highlight
                          ? "text-slate-200"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>

                  {item.source && (
                    <p
                      className={`mt-3 border-t pt-1.5 text-[9px] font-semibold uppercase tracking-wider ${
                        item.highlight
                          ? "border-white/15 text-slate-400"
                          : "border-border/60 text-muted-foreground/80"
                      }`}
                    >
                      {item.source}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Footnote Disclaimer */}
            {activePartner.footnote && (
              <p className="mt-2.5 text-right text-[11px] text-muted-foreground">
                {activePartner.footnote}
              </p>
            )}

            {/* Action Links (ABOUT UNIVERSITY > / COLLABORATIVE PARTNERSHIPS >) */}
            {activePartner.links && activePartner.links.length > 0 && (
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
                {activePartner.links.map((link, idx) => (
                  <Link
                    key={link.id || idx}
                    to={link.to || "/academics"}
                    className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-amber-500 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- FULL-WIDTH PANORAMIC CAMPUS IMAGE ---------------- */}
      {activePartner.campusImage?.url && (
        <div className="relative mt-14 w-full overflow-hidden border-t border-border/60">
          {/* Top fade so the campus architecture emerges smoothly from the Universe orbits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-linear-to-b from-background via-background/60 to-transparent"
          />

          <img
            src={activePartner.campusImage.url}
            alt={activePartner.campusImage.alt || activePartner.name}
            className="h-60 w-full object-cover object-center sm:h-85 md:h-105"
          />

          {/* Subtle Bottom Caption Pill */}
          {activePartner.campusImage.caption && (
            <div className="absolute bottom-4 right-4 z-10 rounded-full border border-white/15 bg-slate-950/75 px-4 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
              {activePartner.campusImage.caption}
            </div>
          )}
        </div>
      )}
    </section>
  );
}