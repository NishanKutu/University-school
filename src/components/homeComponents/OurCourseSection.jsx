import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Default fallback data (matches the exact JSON shape your Admin Dashboard API can return later)
const defaultCourseData = {
  title: "Our Course",
  subtitle:
    "Our institution provides comprehensive undergraduate & postgraduate programmes designed to build industry-ready graduates with strong academic foundations and hands-on skills.",
  viewAllLabel: "View All",
  viewAllLink: "/academics",
  levels: [
    {
      id: "high-school",
      label: "A-Level / +2",
      streams: [
        {
          id: "all-streams",
          label: "All Streams",
          courses: [
            {
              id: "hs-1",
              prefix: "Cambridge",
              title: "Science Stream",
              subtitle: "Physics, Chemistry, Mathematics & Computer Science",
              accentColor: "rose",
              slug: "/academics/science-stream",
            },
            {
              id: "hs-2",
              prefix: "Cambridge",
              title: "Non-Science & Management",
              subtitle: "Economics, Accounting, Business & Mathematics",
              accentColor: "amber",
              slug: "/academics/management-stream",
            },
          ],
        },
      ],
    },
    {
      id: "bachelors",
      label: "Bachelors",
      streams: [
        {
          id: "it-degree",
          label: "IT Degree",
          courses: [
            {
              id: "bsc-1",
              prefix: "Bachelor in",
              title: "Computing",
              subtitle: "BSc (Hons) Computing",
              accentColor: "rose",
              slug: "/academics/computing",
            },
            {
              id: "bsc-2",
              prefix: "Bachelor in",
              title: "Computer Networking and IT Security",
              subtitle: "BSc (Hons) Computer Networking and IT Security",
              accentColor: "amber",
              slug: "/academics/networking-security",
            },
            {
              id: "bsc-3",
              prefix: "Bachelor in",
              title: "Multimedia Technologies",
              subtitle: "BSc (Hons) Multimedia Technologies",
              accentColor: "emerald",
              slug: "/academics/multimedia",
            },
            {
              id: "bsc-4",
              prefix: "Bachelor in",
              title: "Artificial Intelligence",
              subtitle: "BSc (Hons) Computing with Artificial Intelligence",
              accentColor: "sky",
              slug: "/academics/artificial-intelligence",
            },
          ],
        },
        {
          id: "business-degree",
          label: "Business Degree",
          courses: [
            {
              id: "bba-1",
              prefix: "Bachelor in",
              title: "International Business",
              subtitle: "BA (Hons) Business Administration",
              accentColor: "rose",
              slug: "/academics/international-business",
            },
            {
              id: "bba-2",
              prefix: "Bachelor in",
              title: "Digital Business Management",
              subtitle: "BA (Hons) Business Administration",
              accentColor: "sky",
              slug: "/academics/digital-business",
            },
            {
              id: "bba-3",
              prefix: "Bachelor in",
              title: "Advertising and Marketing",
              subtitle: "BA (Hons) Business Administration",
              accentColor: "amber",
              slug: "/academics/advertising-marketing",
            },
            {
              id: "bba-4",
              prefix: "Bachelor in",
              title: "Events and Tourism Management",
              subtitle: "BA (Hons) Business Administration",
              accentColor: "emerald",
              slug: "/academics/events-tourism",
            },
            {
              id: "bba-5",
              prefix: "Bachelor in",
              title: "Accounting and Finance",
              subtitle: "BA (Hons) Business Administration",
              accentColor: "amber",
              slug: "/academics/accounting-finance",
            },
          ],
        },
      ],
    },
    {
      id: "masters",
      label: "Masters",
      streams: [
        {
          id: "msc-it",
          label: "IT Degree",
          courses: [
            {
              id: "msc-1",
              prefix: "MSc IT with Specialisation in",
              title: "Cyber Threat Intelligence",
              subtitle: "Master of Science in Information Technology",
              accentColor: "amber",
              slug: "/academics/cyber-threat-intelligence",
            },
            {
              id: "msc-2",
              prefix: "MSc IT with Specialisation in",
              title: "Artificial Intelligence",
              subtitle: "Master of Science in Information Technology",
              accentColor: "sky",
              slug: "/academics/msc-ai",
            },
            {
              id: "msc-3",
              prefix: "MSc IT with Specialisation in",
              title: "Data Analytics",
              subtitle: "Master of Science in Information Technology",
              accentColor: "emerald",
              slug: "/academics/data-analytics",
            },
            {
              id: "msc-4",
              prefix: "MSc IT with Specialisation in",
              title: "Software Engineering",
              subtitle: "Master of Science in Information Technology",
              accentColor: "sky",
              slug: "/academics/software-engineering",
            },
            {
              id: "msc-5",
              prefix: "MSc IT with Specialisation in",
              title: "DevOps",
              subtitle: "Master of Science in Information Technology",
              accentColor: "rose",
              slug: "/academics/devops",
            },
          ],
        },
      ],
    },
  ],
};

// Pastel card theme presets selectable from the Admin Dashboard
const cardThemeMap = {
  rose: {
    cardBg:
      "bg-gradient-to-br from-rose-50/90 via-rose-50/40 to-background border-rose-200/70 hover:border-rose-300 dark:from-rose-950/30 dark:via-card dark:to-card dark:border-rose-900/50",
    titleColor: "text-rose-600 dark:text-rose-400",
    glow: "bg-rose-400/15",
  },
  amber: {
    cardBg:
      "bg-gradient-to-br from-amber-50/90 via-amber-50/40 to-background border-amber-200/70 hover:border-amber-300 dark:from-amber-950/30 dark:via-card dark:to-card dark:border-amber-900/50",
    titleColor: "text-amber-600 dark:text-amber-400",
    glow: "bg-amber-400/15",
  },
  emerald: {
    cardBg:
      "bg-gradient-to-br from-emerald-50/90 via-emerald-50/40 to-background border-emerald-200/70 hover:border-emerald-300 dark:from-emerald-950/30 dark:via-card dark:to-card dark:border-emerald-900/50",
    titleColor: "text-emerald-600 dark:text-emerald-400",
    glow: "bg-emerald-400/15",
  },
  sky: {
    cardBg:
      "bg-gradient-to-br from-sky-50/90 via-sky-50/40 to-background border-sky-200/70 hover:border-sky-300 dark:from-sky-950/30 dark:via-card dark:to-card dark:border-sky-900/50",
    titleColor: "text-sky-600 dark:text-sky-400",
    glow: "bg-sky-400/15",
  },
};

export default function OurCourseSection({ courseData = defaultCourseData }) {
  const title = courseData?.title ?? defaultCourseData.title;
  const subtitle = courseData?.subtitle ?? defaultCourseData.subtitle;
  const viewAllLabel =
    courseData?.viewAllLabel ?? defaultCourseData.viewAllLabel;
  const viewAllLink = courseData?.viewAllLink ?? defaultCourseData.viewAllLink;
  const levels =
    courseData?.levels && courseData.levels.length > 0
      ? courseData.levels
      : defaultCourseData.levels;

  // Default to "Bachelors" (index 1) if present, otherwise index 0
  const [selectedLevelIdx, setSelectedLevelIdx] = React.useState(
    levels.length > 1 ? 1 : 0,
  );
  const [selectedStreamIdx, setSelectedStreamIdx] = React.useState(0);

  const activeLevel = levels[selectedLevelIdx] || levels[0];
  const streams = activeLevel?.streams || [];
  const activeStream = streams[selectedStreamIdx] || streams[0];
  const courses = activeStream?.courses || [];

  const handleLevelChange = (idx) => {
    setSelectedLevelIdx(idx);
    setSelectedStreamIdx(0);
  };

  return (
    <section className="relative z-20 mt-[-100vh] rounded-t-3xl border-t border-border bg-background pt-20 pb-10 md:pt-24 md:pb-12 shadow-[0_-22px_50px_-12px_rgba(0,0,0,0.12)] dark:shadow-[0_-22px_50px_-12px_rgba(0,0,0,0.45)]">
      {/* Subtle top drag/curtain indicator pill */}
      <div
        aria-hidden="true"
        className="mx-auto mb-8 h-1.5 w-14 rounded-full bg-border"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------------- CENTERED SECTION HEADER ---------------- */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>

          <div className="mt-6">
            <Button asChild variant="outline" size="sm" className="px-6">
              <Link to={viewAllLink}>{viewAllLabel}</Link>
            </Button>
          </div>
        </div>

        {/* ---------------- TIER 1: ACADEMIC LEVEL SEGMENTED PILL ---------------- */}
        <div className="mt-12 flex min-h-27 flex-col items-center justify-center gap-4">
          <div
            role="tablist"
            aria-label="Academic levels"
            className="inline-flex flex-wrap items-center justify-center rounded-full border border-border bg-muted/60 p-1.5 shadow-inner"
          >
            {levels.map((level, idx) => {
              const isActive = idx === selectedLevelIdx;
              return (
                <button
                  key={level.id || idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleLevelChange(idx)}
                  className={`rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-slate-900 text-white shadow-md dark:bg-primary dark:text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {level.label}
                </button>
              );
            })}
          </div>

          {/* ---------------- TIER 2: STREAM SUB-TABS (Shown when >1 stream exists) ---------------- */}
          {streams.length > 1 && (
            <div
              role="tablist"
              aria-label="Programme streams"
              className="inline-flex flex-wrap items-center justify-center rounded-full border border-border bg-muted/60 p-1.5 shadow-inner"
            >
              {streams.map((stream, idx) => {
                const isActive = idx === selectedStreamIdx;
                return (
                  <button
                    key={stream.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedStreamIdx(idx)}
                    className={`rounded-full px-6 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-slate-900 text-white shadow-md dark:bg-primary dark:text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {stream.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ---------------- COURSE CARDS GRID ---------------- */}
        <div className="mt-10 grid min-h-52.5grid-cols-1 content-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, idx) => {
            const theme = cardThemeMap[course.accentColor] || cardThemeMap.sky;

            return (
              <Link
                key={course.id || idx}
                to={course.slug || "/academics"}
                className={`group relative flex min-h-52.5 flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.cardBg}`}
              >
                {/* Decorative soft corner orb */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125 ${theme.glow}`}
                />

                <div>
                  {course.prefix && (
                    <p className="text-xs font-medium text-muted-foreground">
                      {course.prefix}
                    </p>
                  )}

                  <h3
                    className={`mt-1 text-xl font-bold leading-snug tracking-tight ${theme.titleColor}`}
                  >
                    {course.title}
                  </h3>
                </div>

                {course.subtitle && (
                  <p className="mt-6 text-xs text-muted-foreground/90">
                    {course.subtitle}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
