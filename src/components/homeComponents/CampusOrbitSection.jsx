import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Orbit,
  ArrowUpRight,
} from "lucide-react";

const defaultOrbitData = {
  eyebrow: "Campus Chronicles",
  titlePrefix: "The",
  titleHighlight: "CAMPUS",
  titleSuffix: "EXPERIENCE",
  subtitle:
    "A school journey transcends classrooms and lecture halls. Explore our student-led festivals, hackathons, and campus milestones throughout the academic year.",
  viewAllLabel: "View All Events",
  viewAllLink: "/events",
  posts: [
    {
      id: "1",
      date: "May 14, 2026",
      title: "Annual Cultural Jatra",
      excerpt:
        "A vibrant celebration of heritage, traditional music, student performances, and local culinary stalls across the main courtyard.",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
      slug: "/events/annual-cultural-jatra",
      orbitTag: "Culture",
    },
    {
      id: "2",
      date: "May 22, 2026",
      title: "Spring Color Festival",
      excerpt:
        "An unforgettable afternoon filled with colors, live student bands, outdoor games, and campus-wide camaraderie.",
      image:
        "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
      slug: "/events/spring-color-festival",
      orbitTag: "Community",
    },
    {
      id: "3",
      date: "June 05, 2026",
      title: "Inter-House Tech & Science Expo",
      excerpt:
        "Students showcase robotics prototypes, AI applications, and sustainable engineering projects to faculty and guest judges.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      slug: "/events/tech-science-expo",
      orbitTag: "Innovation",
    },
    {
      id: "4",
      date: "June 18, 2026",
      title: "Dashain & Autumn Mela",
      excerpt:
        "Setting the festive mood with student-run stalls, acoustic sessions, traditional swings, and charity fundraisers.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
      slug: "/events/autumn-mela",
      orbitTag: "Festival",
    },
    {
      id: "5",
      date: "July 02, 2026",
      title: "The Amazing Campus Race",
      excerpt:
        "Teams race across campus solving logic puzzles, coding clues, and physical relay challenges for the championship trophy.",
      image:
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
      slug: "/events/amazing-campus-race",
      orbitTag: "Sports",
    },
  ],
};

const ASYMMETRICAL_ORBIT_PATH =
  "M -30 28 C 240 28, 460 155, 675 185 C 835 208, 935 120, 865 65 C 795 10, 680 78, 725 168 C 770 258, 1060 265, 1470 215";

export default function CampusOrbitSection({ orbitData = defaultOrbitData }) {
  // Outer runway ref so scroll progress tracks the full sticky duration
  const runwayRef = React.useRef(null);
  const targetProgressRef = React.useRef(0);
  const smoothProgressRef = React.useRef(0);
  const [drawProgress, setDrawProgress] = React.useState(0);

  const posts =
    orbitData?.posts && orbitData.posts.length > 0
      ? orbitData.posts
      : defaultOrbitData.posts;

  const eyebrow = orbitData?.eyebrow ?? defaultOrbitData.eyebrow;
  const titlePrefix = orbitData?.titlePrefix ?? defaultOrbitData.titlePrefix;
  const titleHighlight =
    orbitData?.titleHighlight ?? defaultOrbitData.titleHighlight;
  const titleSuffix = orbitData?.titleSuffix ?? defaultOrbitData.titleSuffix;
  const subtitle = orbitData?.subtitle ?? defaultOrbitData.subtitle;
  const viewAllLabel = orbitData?.viewAllLabel ?? defaultOrbitData.viewAllLabel;
  const viewAllLink = orbitData?.viewAllLink ?? defaultOrbitData.viewAllLink;

  const [activeIndex, setActiveIndex] = React.useState(
    posts.length > 1 ? 1 : 0,
  );

  React.useEffect(() => {
    let animationFrameId;

    const updateTargetProgress = () => {
      if (!runwayRef.current) return;
      const rect = runwayRef.current.getBoundingClientRect();
      const stickyOffset = 96; 
      const totalRunway = Math.max(1, rect.height - window.innerHeight);

      // Ribbon reaches 100% halfway through the runway, right before OurCourseSection slides over it
      const ribbonScrollSpan = totalRunway * 0.5;
      const scrolled = stickyOffset - rect.top;
      const raw = scrolled / Math.max(1, ribbonScrollSpan);

      targetProgressRef.current = Math.min(1, Math.max(0, raw));
    };

    const animate = () => {
      const diff = targetProgressRef.current - smoothProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        smoothProgressRef.current += diff * 0.08;
        setDrawProgress(smoothProgressRef.current);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    updateTargetProgress();
    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    window.addEventListener("resize", updateTargetProgress);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", updateTargetProgress);
      window.removeEventListener("resize", updateTargetProgress);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const total = posts.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getRelativeOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    /* 170vh scroll runway holds CampusOrbitSection pinned so the ribbon finishes drawing 100% before OurCourseSection slides over it */
    <div ref={runwayRef} className="relative z-10 min-h-[215vh]">
      <section className="sticky top-10 overflow-hidden bg-background py-14 md:py-20 border-t border-border/60">
        {/* ---------------- SCROLL-DRAWN ASYMMETRICAL ORBITAL RIBBON ---------------- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-0 w-full overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 310"
            fill="none"
            preserveAspectRatio="none"
            className="h-50 w-full sm:h-65 md:h-77.5"
          >
            <defs>
              <linearGradient
                id="solarWaveGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="32%" stopColor="#f59e0b" />
                <stop offset="68%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>

              <filter
                id="ribbonGlow"
                x="-10%"
                y="-20%"
                width="120%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="5" result="blur" />
              </filter>
            </defs>

            {/* Subtle faint guide track */}
            <path
              d={ASYMMETRICAL_ORBIT_PATH}
              stroke="url(#solarWaveGradient)"
              strokeOpacity="0.14"
              strokeWidth="2"
              strokeDasharray="6 8"
            />

            {/* Soft Glow Aura Layer */}
            <path
              d={ASYMMETRICAL_ORBIT_PATH}
              stroke="url(#solarWaveGradient)"
              strokeOpacity="0.45"
              strokeWidth="10"
              strokeLinecap="round"
              filter="url(#ribbonGlow)"
              pathLength="1"
              strokeDasharray="1"
              style={{
                strokeDashoffset: 1 - drawProgress,
              }}
            />

            {/* Crisp Bold Foreground Ribbon */}
            <path
              d={ASYMMETRICAL_ORBIT_PATH}
              stroke="url(#solarWaveGradient)"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              style={{
                strokeDashoffset: 1 - drawProgress,
              }}
            />
          </svg>
        </div>

        {/* ---------------- SOLAR SYSTEM BACKGROUND RINGS ---------------- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div className="h-85 w-85 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-400/10 md:h-115 md:w-115" />
          <div className="absolute h-135 w-135 rounded-full border border-dashed border-primary/20 md:h-190 md:w-190" />
          <div className="absolute h-195 w-195 rounded-full border border-dotted border-amber-500/25 md:h-280 md:w-280" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* ---------------- SECTION HEADER ---------------- */}
          <div className="max-w-xl">
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              <Orbit className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              {titlePrefix}{" "}
              <span className="font-extrabold tracking-normal text-foreground">
                {titleHighlight}
              </span>
              <span className="block font-light text-muted-foreground">
                {titleSuffix}
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* ---------------- SOLAR ORBIT 3-CARD CAROUSEL ---------------- */}
          <div className="relative mt-10 h-107.5 sm:h-115 flex items-center justify-center">
            {posts.map((post, index) => {
              const offset = getRelativeOffset(index);
              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isVisibleCard = isCenter || isLeft || isRight;

              let transformClass =
                "translate-x-0 translate-y-24 scale-75 opacity-0 pointer-events-none z-0";

              if (isCenter) {
                transformClass =
                  "translate-x-0 translate-y-0 scale-100 rotate-0 opacity-100 z-30";
              } else if (isLeft) {
                transformClass =
                  "-translate-x-[58%] sm:-translate-x-[88%] lg:-translate-x-[108%] translate-y-8 sm:translate-y-10 scale-[0.84] -rotate-6 opacity-85 hover:opacity-100 z-20 cursor-pointer";
              } else if (isRight) {
                transformClass =
                  "translate-x-[58%] sm:translate-x-[88%] lg:translate-x-[108%] translate-y-8 sm:translate-y-10 scale-[0.84] rotate-6 opacity-85 hover:opacity-100 z-20 cursor-pointer";
              }

              return (
                <div
                  key={post.id || index}
                  onClick={() => {
                    if (!isCenter && isVisibleCard) setActiveIndex(index);
                  }}
                  className={`absolute w-70 sm:w-82.5 md:w-87.5 transition-all duration-500 ease-out ${transformClass}`}
                >
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="absolute -inset-1.5 -z-10 rounded-2xl bg-linear-to-tr from-amber-500/30 via-primary/20 to-amber-400/30 blur-md"
                    />
                  )}

                  <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-shadow duration-300 hover:shadow-2xl">
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {post.orbitTag && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-medium text-foreground backdrop-blur-sm border border-border/60">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          {post.orbitTag}
                        </span>
                      )}
                    </div>

                    <div className="p-5 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5 text-amber-500" />
                        <time>{post.date}</time>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground line-clamp-1">
                        {isCenter ? (
                          <Link
                            to={post.slug || "/events"}
                            className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                          >
                            <span>{post.title}</span>
                            <ArrowUpRight className="h-4 w-4 opacity-70" />
                          </Link>
                        ) : (
                          post.title
                        )}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* ---------------- ORBITAL ARC TRACK & CONTROLS ---------------- */}
          <div className="relative mt-4 flex flex-col items-center">
            <div className="relative flex w-full max-w-md items-center justify-center">
              <div
                aria-hidden="true"
                className="h-px w-full bg-linear-to-r from-transparent via-amber-500/40 to-transparent"
              />

              <div className="absolute flex items-center gap-4 bg-background px-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handlePrev}
                  aria-label="Previous campus story"
                  className="h-9 w-9 rounded-full border-amber-500/30 hover:border-amber-500 hover:bg-amber-500/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="flex items-center gap-2">
                  {posts.map((post, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={post.id || idx}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${post.title}`}
                        className={`rounded-full transition-all duration-300 ${
                          active
                            ? "h-3 w-3 bg-amber-500 ring-4 ring-amber-500/25"
                            : "h-2 w-2 bg-muted-foreground/35 hover:bg-muted-foreground/60"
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
                  aria-label="Next campus story"
                  className="h-9 w-9 rounded-full border-amber-500/30 hover:border-amber-500 hover:bg-amber-500/10"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6">
              <Button asChild variant="outline" size="sm" className="px-6">
                <Link to={viewAllLink}>{viewAllLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
