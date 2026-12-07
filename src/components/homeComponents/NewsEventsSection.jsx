import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Orbit,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

// Default fallback data.
// structure can also be returned by your future Admin Dashboard API.
const defaultNewsEventsData = {
  eyebrow: "Campus Dispatch & Chronicles",
  titlePrefix: "News &",
  titleHighlight: "Events",
  subtitle:
    "Our institution focuses on providing quality education to its students by not just learning from industry experts, but also thriving through vibrant extra-curricular milestones.",
  viewAllLabel: "View All",
  viewAllLink: "/events",
  items: [
    {
      id: "ne-1",
      date: "Jul 02, 2026",
      category: "Inter-House Fest",
      title: "Winnerverse Phase 1: Love and Thunder",
      excerpt:
        "An exhilarating opening week packed with inter-house trivia, stage performances, and creative campus challenges.",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      slug: "/events/winnerverse-phase-1",
    },
    {
      id: "ne-2",
      date: "Jul 16, 2026",
      category: "Flagship Event",
      title: "Winnerverse Phase 2: Ad-Vengers",
      excerpt:
        "The second instalment of the Winnerverse series challenged student teams to pitch live brand campaigns before industry judges.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
      slug: "/events/winnerverse-phase-2",
    },
    {
      id: "ne-3",
      date: "Jul 20, 2026",
      category: "Annual Showcase",
      title: "I Am Campus 2026",
      excerpt:
        "Inspired by classic cinema and theatrical storytelling, all student houses united to celebrate music, drama, and campus spirit.",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
      slug: "/events/i-am-campus-2026",
    },
    {
      id: "ne-4",
      date: "Jul 24, 2026",
      category: "Tech & Cybersecurity",
      title: "The Guardian of Cyberspace",
      excerpt:
        "Cybersecurity students competed in a high-stakes Capture-The-Flag defense simulation and network forensics tournament.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
      slug: "/events/guardian-of-cyberspace",
    },
    {
      id: "ne-5",
      date: "Jul 29, 2026",
      category: "Developer Hackathon",
      title: "Go Web 2026",
      excerpt:
        "Aspiring full-stack developers built and deployed functional web applications in an intense 24-hour campus coding sprint.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
      slug: "/events/go-web-2026",
    },
    {
      id: "ne-6",
      date: "Aug 04, 2026",
      category: "Grand Finale",
      title: "Who's Got The Spark? Finale",
      excerpt:
        "Reaching the climax of the Winnerverse season, houses gathered in the main auditorium for the championship announcement.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      slug: "/events/whos-got-the-spark",
    },
    {
      id: "ne-7",
      date: "Aug 12, 2026",
      category: "Athletics",
      title: "Inter-College Basketball Tournament",
      excerpt:
        "High-energy court action as student athletes competed in the annual championship cup cheered on by the entire campus.",
      image:
        "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
      slug: "/events/basketball-tournament",
    },
  ],
};

export default function NewsEventsSection({
  newsEventsData = defaultNewsEventsData,
}) {
  const sectionRef = React.useRef(null);

  const targetProgressRef = React.useRef(0);
  const smoothProgressRef = React.useRef(0);

  const [scrollProgress, setScrollProgress] = React.useState(0);

  // Once the user manually navigates, scroll-based navigation stops.
  const [hasUserInteracted, setHasUserInteracted] = React.useState(false);

  // Safely resolve content from props or fallback data.
  const eyebrow = newsEventsData?.eyebrow ?? defaultNewsEventsData.eyebrow;

  const titlePrefix =
    newsEventsData?.titlePrefix ?? defaultNewsEventsData.titlePrefix;

  const titleHighlight =
    newsEventsData?.titleHighlight ?? defaultNewsEventsData.titleHighlight;

  const subtitle = newsEventsData?.subtitle ?? defaultNewsEventsData.subtitle;

  const viewAllLabel =
    newsEventsData?.viewAllLabel ?? defaultNewsEventsData.viewAllLabel;

  const viewAllLink =
    newsEventsData?.viewAllLink ?? defaultNewsEventsData.viewAllLink;

  const items =
    Array.isArray(newsEventsData?.items) && newsEventsData.items.length > 0
      ? newsEventsData.items
      : defaultNewsEventsData.items;

  const total = items.length;

  const [activeIndex, setActiveIndex] = React.useState(total > 1 ? 1 : 0);

  // Calculate the active card directly during rendering.
  // This avoids calling setState inside an effect to synchronize state.
  const effectiveActiveIndex =
    !hasUserInteracted && total >= 3
      ? scrollProgress > 0.62
        ? 2
        : 1
      : Math.min(activeIndex, Math.max(0, total - 1));

  // Smooth scroll progress for the Solar Eclipse title reveal
  // and gentle orbital movement.
  React.useEffect(() => {
    let frameId;

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startTrigger = windowHeight * 0.92;
      const endTrigger = windowHeight * 0.15;

      const raw =
        (startTrigger - rect.top) / Math.max(1, startTrigger - endTrigger);

      targetProgressRef.current = Math.min(1, Math.max(0, raw));
    };

    const animate = () => {
      const diff = targetProgressRef.current - smoothProgressRef.current;

      if (Math.abs(diff) > 0.0005) {
        smoothProgressRef.current += diff * 0.08;

        setScrollProgress(smoothProgressRef.current);
      }

      frameId = requestAnimationFrame(animate);
    };

    // Initialize scroll position.
    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      cancelAnimationFrame(frameId);
    };
  }, []);

  // Previous card.
  const handlePrev = () => {
    if (total <= 1) return;

    setHasUserInteracted(true);

    setActiveIndex((effectiveActiveIndex - 1 + total) % total);
  };

  // Next card.
  const handleNext = () => {
    if (total <= 1) return;

    setHasUserInteracted(true);

    setActiveIndex((effectiveActiveIndex + 1) % total);
  };

  // Select a particular card.
  const handleSelect = (idx) => {
    setHasUserInteracted(true);
    setActiveIndex(idx);
  };

  // Circular shortest-distance offset.
  // This allows cards to wrap around both edges.
  const getCircularOffset = (index) => {
    let diff = index - effectiveActiveIndex;

    if (diff > total / 2) {
      diff -= total;
    }

    if (diff < -total / 2) {
      diff += total;
    }

    return diff;
  };

  // Solar Eclipse title reveal interpolation.
  const headerReveal = Math.min(1, Math.max(0, scrollProgress * 2.4));

  const easedHeader = 1 - Math.pow(1 - headerReveal, 3);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent py-16 md:py-24"
    >
      {/* CENTERED SOLAR-REVEAL HEADER */}
      <div
        style={{
          opacity: 0.25 + 0.75 * easedHeader,
          transform: `translateY(${
            (1 - easedHeader) * 24
          }px) scale(${0.96 + 0.04 * easedHeader})`,
        }}
        className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8"
      >
        {eyebrow && (
          <div className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          <span>{titlePrefix} </span>

          <span className="bg-linear-to-r from-slate-900 via-amber-600 to-slate-900 bg-clip-text text-transparent dark:from-white dark:via-amber-400 dark:to-white">
            {titleHighlight}
          </span>
        </h2>

        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        )}

        {/* EXPANDING SOLAR HORIZON LINE */}
        <div
          aria-hidden="true"
          className="mx-auto mt-5 flex items-center justify-center gap-2"
        >
          <span
            style={{
              width: `${Math.round(48 * easedHeader)}px`,
            }}
            className="h-px bg-linear-to-r from-transparent to-amber-500/60 transition-all duration-150"
          />

          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]" />

          <span
            style={{
              width: `${Math.round(48 * easedHeader)}px`,
            }}
            className="h-px bg-liinear-to-l from-transparent to-amber-500/60 transition-all duration-150"
          />
        </div>
      </div>

      {/* WIDE SOLAR HORIZONTAL ORBIT STAGE */}
      <div className="relative z-10 mt-10">
        {/* SOLAR TRAJECTORY EQUATOR LINE */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 items-center justify-center"
        >
          <div className="h-px w-full max-w-375 bg-linear-to-r from-transparent via-amber-500/25 to-transparent" />

          <div className="absolute h-90 w-90 rounded-full bg-amber-500/6 blur-3xl" />
        </div>

        {/* EDGE GRADIENT MASKS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-20 bg-linear-to-r from-background to-transparent sm:block lg:w-36"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-20 bg-linear-to-l from-background to-transparent sm:block lg:w-36"
        />

        {/* FIVE-SLOT ORBITAL TRACK */}
        <div className="relative mx-auto flex h-107.5 max-w-[1600px] items-center justify-center sm:h-115">
          {items.map((item, idx) => {
            const offset = getCircularOffset(idx);

            const isCenter = offset === 0;
            const isNear = Math.abs(offset) === 1;

            let positionClass =
              "translate-x-0 scale-75 opacity-0 pointer-events-none z-0";

            if (isCenter) {
              positionClass = "translate-x-0 scale-100 opacity-100 z-20";
            } else if (offset === -1) {
              positionClass =
                "-translate-x-[68%] sm:-translate-x-[96%] lg:-translate-x-[104%] scale-[0.86] opacity-80 hover:opacity-100 z-10 cursor-pointer";
            } else if (offset === 1) {
              positionClass =
                "translate-x-[68%] sm:translate-x-[96%] lg:translate-x-[104%] scale-[0.86] opacity-80 hover:opacity-100 z-10 cursor-pointer";
            } else if (offset === -2) {
              positionClass =
                "-translate-x-[135%] lg:-translate-x-[196%] scale-[0.74] opacity-35 pointer-events-none z-0 hidden sm:block";
            } else if (offset === 2) {
              positionClass =
                "translate-x-[135%] lg:translate-x-[196%] scale-[0.74] opacity-35 pointer-events-none z-0 hidden sm:block";
            }

            return (
              <div
                key={item.id || idx}
                onClick={() => {
                  if (isNear) {
                    handleSelect(idx);
                  }
                }}
                className={`absolute w-71.25 sm:w-85 md:w-93.75 transition-all duration-500 ease-out ${positionClass}`}
              >
                {/* ACTIVE SOLAR CORONA GLOW */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-linear-to-tr from-amber-500/20 via-amber-400/10 to-sky-500/15 blur-xl"
                  />
                )}

                <article
                  className={`group overflow-hidden rounded-2xl border transition-all duration-500 backdrop-blur-md ${
                    isCenter
                      ? "border-amber-500/35 bg-card/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)]"
                      : "border-border/70 bg-card/75 shadow-md"
                  }`}
                >
                  {/* EVENT COVER IMAGE */}
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.title || "Campus event"}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {item.category && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
                        <Orbit className="h-3 w-3 text-amber-500" />
                        <span>{item.category}</span>
                      </span>
                    )}
                  </div>

                  {/* CARD BODY */}
                  <div className="p-5 text-center sm:p-6">
                    <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5 text-amber-500" />
                      <time>{item.date}</time>
                    </div>

                    <h3 className="mt-2 line-clamp-1 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                      {isCenter ? (
                        <Link
                          to={item.slug || "/events"}
                          className="inline-flex items-center justify-center gap-1 transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                        >
                          <span>{item.title}</span>

                          <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-500" />
                        </Link>
                      ) : (
                        item.title
                      )}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.excerpt}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* NAVIGATION ARROWS, ORBIT DOTS & VIEW ALL */}
        <div className="relative z-20 mt-4 flex flex-col items-center px-4">
          <div className="flex items-center gap-5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handlePrev}
              disabled={total <= 1}
              aria-label="Previous news or event"
              className="h-10 w-10 rounded-full border-border/80 bg-card/85 backdrop-blur-md transition-all hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* PLANETARY DOT INDICATORS */}
            <div className="flex items-center gap-2">
              {items.map((item, idx) => {
                const isActive = idx === effectiveActiveIndex;

                return (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-label={`View ${item.title || `item ${idx + 1}`}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-2.5 w-6 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.75)]"
                        : "h-2 w-2 bg-muted-foreground/35 hover:bg-muted-foreground/65"
                    }`}
                  />
                );
              })}
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleNext}
              disabled={total <= 1}
              aria-label="Next news or event"
              className="h-10 w-10 rounded-full border-border/80 bg-card/85 backdrop-blur-md transition-all hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* VIEW ALL BUTTON */}
          {viewAllLabel && (
            <div className="mt-6">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full border-border/80 bg-card/85 px-7 backdrop-blur-md transition-colors hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400"
              >
                <Link to={viewAllLink}>{viewAllLabel}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
