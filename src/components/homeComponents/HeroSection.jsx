import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

const defaultHeroData = {
  badgeText: "Admissions Open 2026",
  centerImage: {
    url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
    alt: "Main Campus Observatory & Courtyard",
    caption: "Main Academic Campus • Est. 1996",
  },
  galleryImages: [
    {
      id: "hero-img-1",
      url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
      alt: "Main Campus Observatory & Courtyard",
      caption: "Main Academic Campus • Est. 1996",
    },
    {
      id: "hero-img-2",
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
      alt: "Innovation & Computing Research Wing",
      caption: "AI & Robotics Innovation Hub",
    },
    {
      id: "hero-img-3",
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
      alt: "International Graduation Convocation",
      caption: "Global Partner Convocation Ceremony",
    },
  ],
  leftContent: {
    heading: "Academic Excellence in Orbit",
    description:
      "Internationally recognized degrees in Computing, Artificial Intelligence, and Global Business engineered for tomorrow's innovators.",
    ctaLabel: "Explore Courses",
    ctaLink: "/academics",
  },
  rightContent: {
    heading: "Launch Your Global Career",
    description:
      "Hands-on industry labs, merit scholarships, and global university partnerships that turn ambitious students into industry-ready leaders.",
    ctaLabel: "Apply Now",
    ctaLink: "/admissions",
  },
};

export default function HeroSection({ heroData = defaultHeroData }) {
  const badgeText = heroData?.badgeText ?? defaultHeroData.badgeText;
  const leftContent = heroData?.leftContent ?? defaultHeroData.leftContent;
  const rightContent = heroData?.rightContent ?? defaultHeroData.rightContent;

  const [entered, setEntered] = React.useState(false);

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const slides = React.useMemo(() => {
    const rawList =
      heroData?.galleryImages && heroData.galleryImages.length > 0
        ? heroData.galleryImages.filter((item) => item?.url)
        : heroData?.centerImage?.url
          ? [heroData.centerImage]
          : defaultHeroData.galleryImages;

    return rawList.length > 0 ? rawList : defaultHeroData.galleryImages;
  }, [heroData]);

  const primarySlide = slides[0];

  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const thumbRefs = React.useRef([]);

  const safeActiveIndex = activeIndex >= slides.length ? 0 : activeIndex;

  const openLightbox = (startIndex = 0) => {
    const safeIndex = Math.min(Math.max(0, startIndex), slides.length - 1);
    setActiveIndex(safeIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goPrev = React.useCallback(() => {
    setActiveIndex((prev) => {
      const current = prev >= slides.length ? 0 : prev;
      return (current - 1 + slides.length) % slides.length;
    });
  }, [slides.length]);

  const goNext = React.useCallback(() => {
    setActiveIndex((prev) => {
      const current = prev >= slides.length ? 0 : prev;
      return (current + 1) % slides.length;
    });
  }, [slides.length]);

  React.useEffect(() => {
    if (!lightboxOpen) return;
    thumbRefs.current[safeActiveIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [safeActiveIndex, lightboxOpen]);

  React.useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const activeSlide = slides[safeActiveIndex] || primarySlide;

  return (
    <section className="relative flex min-h-[calc(100svh-6rem)] flex-col justify-center overflow-hidden bg-background py-10 md:py-12">
      {/* ---------------- AMBIENT SOLAR / COSMOS BACKDROP ---------------- */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-all duration-1000 ease-out ${
          entered ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        <div className="absolute top-1/2 left-1/2 h-135 w-135 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/15" />

        <div className="absolute top-1/2 left-1/2 h-95 w-95 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60 sm:h-115 sm:w-115" />
        <div className="absolute top-1/2 left-1/2 h-160 w-160 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border/50 sm:h-195 sm:w-195" />
        <div className="hidden lg:block absolute top-1/2 left-1/2 h-270 w-270 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/35" />

        <div className="absolute top-1/2 left-1/2 h-95 w-95 -translate-x-1/2 -translate-y-1/2 animate-[spin_28s_linear_infinite] sm:h-115 sm:w-115">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
        </div>
        <div className="absolute top-1/2 left-1/2 h-160 w-160 -translate-x-1/2 -translate-y-1/2 animate-[spin_46s_linear_infinite_reverse] sm:h-195 sm:w-195">
          <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-slate-400 dark:bg-slate-300 shadow-sm" />
        </div>

        {/* Seamless bottom dissolve so the outer orbital ring & glow fade smoothly into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* ---------------- MAIN CONTENT CONTAINER ---------------- */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Orbit Pill */}
        {badgeText && (
          <div
            className={`mb-8 flex justify-center transition-all duration-700 delay-200 ease-out md:mb-10 ${
              entered ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
            }`}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{badgeText}</span>
            </div>
          </div>
        )}

        {/* 3-Column Planetary Alignment */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* LEFT CONTENT BLOCK */}
          <div
            className={`order-2 flex flex-col items-center text-center transition-all duration-700 delay-300 ease-out lg:order-1 lg:col-span-4 lg:items-end lg:text-right ${
              entered
                ? "translate-x-0 translate-y-0 opacity-100"
                : "translate-y-5 opacity-0 lg:-translate-x-8 lg:translate-y-0"
            }`}
          >
            <div className="max-w-md space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span>Academics</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl xl:text-[2.6rem] xl:leading-[1.15]">
                {leftContent.heading}
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {leftContent.description}
              </p>

              <div className="pt-2">
                <Button asChild size="lg" className="rounded-full px-6">
                  <Link to={leftContent.ctaLink || "/academics"}>
                    <span>{leftContent.ctaLabel}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* CENTER HERO IMAGE PORTAL */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => openLightbox(0)}
              aria-label="Open campus photo gallery"
              className={`group relative flex items-center justify-center rounded-full transition-all duration-700 delay-100 ease-out focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/40 ${
                entered
                  ? "scale-100 opacity-100 blur-0"
                  : "scale-90 opacity-0 blur-[2px]"
              }`}
            >
              <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-amber-500/25 via-transparent to-slate-400/20 blur-md transition-all duration-500 group-hover:scale-105 group-hover:from-amber-500/40" />

              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-border/80 bg-card p-2 shadow-2xl sm:h-80 sm:w-80 xl:h-85 xl:w-85">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <img
                    src={primarySlide.url}
                    alt={primarySlide.alt || "Campus Showcase"}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-t from-slate-950/75 via-slate-950/15 to-transparent pb-6 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/80 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                      <Expand className="h-3.5 w-3.5 text-amber-400" />
                      <span>
                        {slides.length > 1
                          ? `View Gallery (${slides.length})`
                          : "View Photo"}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {primarySlide.caption && (
                <div className="absolute -bottom-4 rounded-full border border-border bg-card/95 px-4 py-1 text-[11px] font-medium text-muted-foreground shadow-md backdrop-blur-md">
                  {primarySlide.caption}
                </div>
              )}
            </button>

            {slides.length > 1 && (
              <div
                className={`mt-7 flex items-center gap-2 transition-all duration-700 delay-500 ease-out ${
                  entered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                {slides.slice(0, 4).map((slide, idx) => (
                  <button
                    key={slide.id || idx}
                    type="button"
                    onClick={() => openLightbox(idx)}
                    title={slide.caption || `View photo ${idx + 1}`}
                    className="group relative h-10 w-10 overflow-hidden rounded-full border border-border/90 bg-card p-0.5 shadow-sm transition-all hover:scale-110 hover:border-amber-500"
                  >
                    <img
                      src={slide.url}
                      alt={slide.alt || `Preview ${idx + 1}`}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </button>
                ))}

                {slides.length > 4 && (
                  <button
                    type="button"
                    onClick={() => openLightbox(4)}
                    title="View all photos"
                    className="flex h-10 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 px-3 text-xs font-bold text-amber-600 shadow-sm transition-all hover:scale-105 hover:bg-amber-500 hover:text-slate-950 dark:text-amber-400 dark:hover:text-slate-950"
                  >
                    +{slides.length - 4}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* RIGHT CONTENT BLOCK */}
          <div
            className={`order-3 flex flex-col items-center text-center transition-all duration-700 delay-400 ease-out lg:col-span-4 lg:items-start lg:text-left ${
              entered
                ? "translate-x-0 translate-y-0 opacity-100"
                : "translate-y-5 opacity-0 lg:translate-x-8 lg:translate-y-0"
            }`}
          >
            <div className="max-w-md space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span>Admissions</span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl xl:text-[2.6rem] xl:leading-[1.15]">
                {rightContent.heading}
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {rightContent.description}
              </p>

              <div className="pt-2">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-border bg-background/60 px-6 backdrop-blur-xs hover:bg-accent"
                >
                  <Link to={rightContent.ctaLink || "/admissions"}>
                    <span>{rightContent.ctaLabel}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- FULL-SCREEN GALLERY LIGHTBOX MODAL ---------------- */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Campus Photo Gallery"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-950/90 p-4 backdrop-blur-xl sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl items-center justify-between gap-4 text-white"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">
                <Images className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {safeActiveIndex + 1} / {slides.length}
                </span>
              </span>
              {activeSlide.caption && (
                <p className="hidden text-sm font-medium text-slate-200 sm:block">
                  {activeSlide.caption}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-slate-950"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto flex w-full max-w-5xl items-center justify-center"
          >
            {slides.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-amber-400 hover:text-amber-400 sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
              <img
                src={activeSlide.url}
                alt={activeSlide.alt || "Campus Gallery Photo"}
                className="max-h-[62vh] w-auto max-w-full object-contain sm:max-h-[68vh]"
              />
              {activeSlide.caption && (
                <div className="border-t border-white/10 bg-slate-950/85 px-4 py-2.5 text-center text-xs font-medium text-slate-200 sm:hidden">
                  {activeSlide.caption}
                </div>
              )}
            </div>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-amber-400 hover:text-amber-400 sm:right-4"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {slides.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-w-full items-center gap-2.5 overflow-x-auto rounded-2xl border border-white/15 bg-white/5 p-2.5 backdrop-blur-md"
            >
              {slides.map((slide, idx) => {
                const isSelected = idx === safeActiveIndex;
                return (
                  <button
                    key={slide.id || idx}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select photo ${idx + 1}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-16 sm:w-24 ${
                      isSelected
                        ? "scale-105 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)]"
                        : "border-transparent opacity-55 hover:opacity-95"
                    }`}
                  >
                    <img
                      src={slide.url}
                      alt={slide.alt || `Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
