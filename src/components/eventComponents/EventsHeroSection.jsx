
import { Orbit, Sparkles, ArrowDown } from "lucide-react";

const defaultEventsHeroData = {
  eyebrow: "Campus Chronicles & Dispatch",
  titleHighlight: "Discover",
  titleMain: "news & events happening across our campus.",
  subtitle:
    "Our institution focuses on providing holistic education to students—learning not just from industry experts, but thriving through hackathons, research showcases, and student-led festivals.",
  scrollHint: "Scroll to Enter the News Vortex",
  featuredStat: {
    value: "40+",
    label: "Annual Campus Events & Hackathons",
  },
};

export default function EventsHeroSection({
  heroData = defaultEventsHeroData,
  onScrollDown,
}) {
  const eyebrow = heroData?.eyebrow ?? defaultEventsHeroData.eyebrow;
  const titleHighlight =
    heroData?.titleHighlight ?? defaultEventsHeroData.titleHighlight;
  const titleMain = heroData?.titleMain ?? defaultEventsHeroData.titleMain;
  const subtitle = heroData?.subtitle ?? defaultEventsHeroData.subtitle;
  const scrollHint = heroData?.scrollHint ?? defaultEventsHeroData.scrollHint;
  const featuredStat =
    heroData?.featuredStat ?? defaultEventsHeroData.featuredStat;

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-border/70 bg-gradient-to-b from-sky-50/80 via-background to-background px-4 pt-12 pb-10 dark:from-slate-950 dark:via-background dark:to-background sm:px-6 lg:px-8">
      {/* ---------------- SOLAR HORIZON & ORBITAL RINGS BACKDROP ---------------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft upper sky / cosmos corona glow */}
        <div className="absolute left-1/2 top-[18%] h-105 w-105 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-500/15 md:h-160 md:w-160" />

        {/* Concentric Rising Solar Horizon Arcs (replaces flat arches with celestial orbits) */}
        <div className="absolute bottom-60 right-30 h-155 w-155 rounded-full border border-dashed border-amber-500/25 sm:h-205 sm:w-205 md:bottom-75 md:right-20 md:h-245 md:w-245">
          <span className="absolute left-[18%] top-[14%] h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
        </div>
        <div className="absolute bottom-45 right-15 h-120 w-120 rounded-full border border-sky-500/20 sm:h-160 sm:w-160 md:bottom-55 md:right-0 md:h-190 md:w-190">
          <span className="absolute left-[12%] top-[28%] h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
        </div>

        {/* Subtle Starlight Nodes */}
        <span className="absolute left-[14%] top-[22%] h-1.5 w-1.5 rounded-full bg-amber-400/70" />
        <span className="absolute left-[28%] top-[14%] h-1 w-1 rounded-full bg-sky-400/60" />
        <span className="absolute right-[22%] top-[18%] h-1.5 w-1.5 rounded-full bg-amber-300/60" />
      </div>

      {/* Top Spacer for visual balance */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 shadow-xs backdrop-blur-md dark:text-amber-400">
          <Orbit className="h-3.5 w-3.5 animate-[spin_12s_linear_infinite]" />
          <span>{eyebrow}</span>
        </div>

        {featuredStat && (
          <div className="hidden items-center gap-2.5 rounded-full border border-border/80 bg-card/80 px-4 py-1.5 text-xs backdrop-blur-md sm:flex">
            <span className="font-extrabold text-amber-600 dark:text-amber-400">
              {featuredStat.value}
            </span>
            <span className="text-muted-foreground">{featuredStat.label}</span>
          </div>
        )}
      </div>

      {/* ---------------- MAIN EDITORIAL HERO CONTENT ---------------- */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-orange-400">
              {titleHighlight}
            </span>{" "}
            <span>{titleMain}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Right Side: Celestial Observatory / Campus Beacon Visual */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative flex h-70 w-70 items-center justify-center sm:h-85 sm:w-85">
            {/* Outer Revolving Orbit */}
            <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-amber-500/40">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.95)]" />
            </div>

            {/* Middle Counter-Revolving Orbit */}
            <div className="absolute inset-7 animate-[spin_20s_linear_infinite_reverse] rounded-full border border-sky-500/30">
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
            </div>

            {/* Central Solar Observatory Card */}
            <div className="relative flex h-48 w-48 flex-col items-center justify-center rounded-full border border-amber-500/30 bg-card/90 p-6 text-center shadow-2xl backdrop-blur-md sm:h-56 sm:w-56">
              <Sparkles className="h-7 w-7 text-amber-500" />
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Live Orbit
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                2026 Academic Season
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Stories • Hackathons • Festivals
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- BOTTOM SCROLL-TO-NAVBAR TRIGGER ---------------- */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center">
        <button
          type="button"
          onClick={onScrollDown}
          className="group inline-flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
        >
          <span>{scrollHint}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/85 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:translate-y-1 group-hover:border-amber-500/50">
            <ArrowDown className="h-4 w-4 text-amber-500" />
          </span>
        </button>
      </div>
    </section>
  );
}
