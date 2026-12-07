import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";

// Default fallback data (matches the exact JSON shape Admin Dashboard API can return later)
const defaultHeroData = {
  badgeText: "Admissions Open • 2026–2027",
  centerImage: {
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    alt: "University students walking on campus",
    caption: "Main Academic Campus",
  },
  leftContent: {
    heading: "Shaping Tomorrow's Leaders & Innovators",
    description:
      "We combine rigorous academic excellence with hands-on research, empowering students to think critically and solve real-world challenges.",
    ctaLabel: "Apply Now",
    ctaLink: "/admissions",
  },
  rightContent: {
    heading: "A Vibrant & Inclusive Learning Community",
    description:
      "With world-class laboratories, dedicated faculty mentors, and over 40 student clubs, every learner finds their path to thrive.",
    ctaLabel: "Explore Academics",
    ctaLink: "/academics",
  },
};

export default function HeroSection({ heroData = defaultHeroData }) {
  const [isVisible, setIsVisible] = React.useState(false);

  // Triggers the entrance animation right after the component mounts
  React.useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => cancelAnimationFrame(timer);
  }, []);

  const { badgeText, centerImage, leftContent, rightContent } = {
    ...defaultHeroData,
    ...heroData,
  };

  return (
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-24">
      {/* Subtle radial background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="h-90 w-90 rounded-full bg-primary/10 blur-3xl md:h-125 md:w-125" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Optional Top Announcement Pill */}
        {badgeText && (
          <div
            className={`mb-8 flex justify-center transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <Badge
              variant="secondary"
              className="gap-1.5 px-3.5 py-1 text-xs font-medium"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {badgeText}
            </Badge>
          </div>
        )}

        {/* 3-Column Layout: Left Text | Center Pop-Out Image | Right Text */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* ---------------- LEFT CONTENT (Slides in from Left) ---------------- */}
          <div
            className={`lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left transition-all duration-700 delay-150 ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-16 opacity-0"
            }`}
          >
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {leftContent.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {leftContent.description}
            </p>
            {leftContent.ctaLabel && (
              <div className="mt-6">
                <Button asChild size="lg" className="gap-2">
                  <Link to={leftContent.ctaLink || "/admissions"}>
                    {leftContent.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* ---------------- CENTER IMAGE (Pops out from Behind) ---------------- */}
          <div className="lg:col-span-4 flex justify-center">
            <div
              className={`group relative w-full max-w-95 transition-all duration-700 ease-out ${
                isVisible
                  ? "scale-100 translate-y-0 opacity-100"
                  : "scale-75 translate-y-6 opacity-0"
              }`}
            >
              {/* Decorative tilted backdrop card behind the image to emphasize depth */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 -rotate-3 rounded-2xl bg-primary/15 transition-transform duration-500 group-hover:rotate-0"
              />

              {/* Main Admin-Controlled Image Container */}
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
                <img
                  src={centerImage.url}
                  alt={centerImage.alt}
                  className="aspect-4/5 w-full object-cover"
                />

                {/* Optional bottom caption bar */}
                {centerImage.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/40 to-transparent p-4 text-white">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <GraduationCap className="h-4 w-4 shrink-0" />
                      <span>{centerImage.caption}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ---------------- RIGHT CONTENT (Slides in from Right) ---------------- */}
          <div
            className={`lg:col-span-4 flex flex-col items-center text-center lg:items-end lg:text-right transition-all duration-700 delay-300 ease-out ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-16 opacity-0"
            }`}
          >
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {rightContent.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {rightContent.description}
            </p>
            {rightContent.ctaLabel && (
              <div className="mt-6">
                <Button asChild variant="outline" size="lg">
                  <Link to={rightContent.ctaLink || "/academics"}>
                    {rightContent.ctaLabel}
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
