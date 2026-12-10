import * as React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UniverseBackground from "@/components/homeComponents/UniverseBackground";
import EventsHeroSection from "@/components/eventComponents/EventsHeroSection";
import NewsTornadoVortex from "@/components/eventComponents/NewsTornadoVortex";
import { fetchEventsPageData } from "@/api/eventsPageApi";
import { Sparkles } from "lucide-react";

// Default fallback data while fetching or if backend is unreachable
const defaultEventsPageData = {
  itemsPerPage: 7,
  hero: {
    eyebrow: "Campus Chronicles & Dispatch",
    titleHighlight: "Find",
    titleMain: "news & events happening in our campus.",
    subtitle:
      "Our institution focuses on providing quality education to its students by not just learning from industry experts, but also thriving through vibrant extra-curricular milestones.",
    scrollHint: "Scroll to Explore the News Tornado",
    featuredStat: {
      value: "40+",
      label: "Annual Campus Events & Showcases",
    },
  },
  categories: ["All", "Tech & AI", "Campus Life", "Festivals", "Workshops"],
  events: [
    {
      id: "ev-1",
      date: "Nov 25, 2026",
      category: "Campus Life",
      title: "Why Global Exposure Matters For Students",
      excerpt:
        "Discover how our students gain international exposure before graduation through exchange programmes, global hackathons, and cross-border research.",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      slug: "/events/global-exposure",
    },
    {
      id: "ev-2",
      date: "Nov 18, 2026",
      category: "Tech & AI",
      title: "Hackathon 2026: Cosmic Code Sprint",
      excerpt:
        "A two-week celebration of innovation, technology, and teamwork designed to push engineering boundaries and inspire student creativity.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      slug: "/events/hackathon-2026",
    },
    {
      id: "ev-3",
      date: "Oct 04, 2026",
      category: "Tech & AI",
      title: "AI-Powered Automation Is Transforming Education",
      excerpt:
        "Explore how intelligent automation is transforming classrooms, streamlining research workflows, and preparing students for technology-driven careers.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      slug: "/events/ai-powered-automation",
    },
    {
      id: "ev-4",
      date: "Aug 13, 2026",
      category: "Festivals",
      title: "Carousel 30: Celebrating Three Decades of Excellence",
      excerpt:
        "From futuristic experiences and global cultures to live performances and artistic showcases, students came together to celebrate our milestone anniversary.",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
      slug: "/events/carousel-30",
    },
    {
      id: "ev-5",
      date: "Aug 12, 2026",
      category: "Workshops",
      title: "How A Computing Degree Opens Doors In The Digital Era",
      excerpt:
        "Technology shapes almost every industry, and skilled computing graduates are in high demand across AI, cloud architecture, and software engineering.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      slug: "/events/computing-degree-digital-era",
    },
    {
      id: "ev-6",
      date: "Jul 23, 2026",
      category: "Tech & AI",
      title: "AI Is Shaping The Next Generation of Innovators",
      excerpt:
        "Discover how artificial intelligence is transforming careers and industries, and how practical computing skills prepare students for tomorrow.",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      slug: "/events/ai-shaping-next-generation",
    },
    {
      id: "ev-7",
      date: "Mar 31, 2026",
      category: "Tech & AI",
      title: "Predicting Cyber Attacks Before They Happen",
      excerpt:
        "Artificial intelligence is transforming cybersecurity by predicting threats before they strike through machine learning and real-time anomaly detection.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      slug: "/events/predicting-cyber-attacks",
    },
    {
      id: "ev-8",
      date: "Aug 20, 2025",
      category: "Festivals",
      title: "Aspire 2025: Three-Day Innovation & Arts Showcase",
      excerpt:
        "Aspire 2025 was a three-day flagship campus experience that inspired, challenged, and celebrated student talent across disciplines.",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
      slug: "/events/aspire-2025",
    },
    {
      id: "ev-9",
      date: "Aug 13, 2025",
      category: "Workshops",
      title: "Global Pathway Showcase & Industry Panel",
      excerpt:
        "The Global Pathway Programme connects high-achieving students with international university mentors and global industry fellowships.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      slug: "/events/global-pathway-showcase",
    },
    {
      id: "ev-10",
      date: "Aug 10, 2025",
      category: "Campus Life",
      title: "FYP & IoT Hardware Exhibition",
      excerpt:
        "Final-year students demonstrated smart-campus IoT sensors, autonomous drones, and renewable energy prototypes on the main stage.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      slug: "/events/fyp-iot-showcase",
    },
  ],
};

export default function Events({ eventsPageData: propPageData }) {
  const contentRef = React.useRef(null);
  const [apiData, setApiData] = React.useState(null);
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  // Fetch live Events & News CMS data from MongoDB on mount
  React.useEffect(() => {
    if (propPageData) return;
    const controller = new AbortController();

    fetchEventsPageData(controller.signal)
      .then((data) => {
        if (data) setApiData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.warn("Using fallback Events data:", err.message);
        }
      });

    return () => controller.abort();
  }, [propPageData]);

  const activeSource = propPageData || apiData;

  const itemsPerPage =
    activeSource?.itemsPerPage ?? defaultEventsPageData.itemsPerPage;

  // Normalize backend heroData (from AdminEventsDashboard) into EventsHeroSection's prop shape
  const hero = React.useMemo(() => {
    const rawHero = activeSource?.heroData || activeSource?.hero;
    if (!rawHero) return defaultEventsPageData.hero;

    return {
      ...defaultEventsPageData.hero,
      ...rawHero,
      featuredStat: {
        ...defaultEventsPageData.hero.featuredStat,
        ...(rawHero.featuredStat || {}),
      },
    };
  }, [activeSource]);

  // Use MongoDB eventsList when available, falling back to default events
  const events = React.useMemo(() => {
    if (
      Array.isArray(activeSource?.eventsList) &&
      activeSource.eventsList.length > 0
    ) {
      return activeSource.eventsList;
    }
    if (Array.isArray(activeSource?.events) && activeSource.events.length > 0) {
      return activeSource.events;
    }
    return defaultEventsPageData.events;
  }, [activeSource]);

  // Automatically build unique category filter pills from the live events list
  const categories = React.useMemo(() => {
    if (
      Array.isArray(activeSource?.categories) &&
      activeSource.categories.length > 0
    ) {
      return activeSource.categories;
    }

    const uniqueCats = Array.from(
      new Set(events.map((ev) => ev.category?.trim()).filter(Boolean)),
    );

    return uniqueCats.length > 0
      ? ["All", ...uniqueCats]
      : defaultEventsPageData.categories;
  }, [activeSource, events]);

  // Reset selectedCategory back to "All" if Admin deletes all events in that category
  React.useEffect(() => {
    if (
      selectedCategory !== "All" &&
      !categories.some(
        (cat) => cat.toLowerCase() === selectedCategory.toLowerCase(),
      )
    ) {
      setSelectedCategory("All");
    }
  }, [categories, selectedCategory]);

  const filteredEvents = React.useMemo(() => {
    if (selectedCategory === "All") return events;
    return events.filter(
      (ev) => ev.category?.toLowerCase() === selectedCategory.toLowerCase(),
    );
  }, [events, selectedCategory]);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* 1. FULL-VIEWPORT LANDING HERO ABOVE THE NAVBAR */}
      <EventsHeroSection heroData={hero} onScrollDown={scrollToContent} />

      {/* 2. STICKY NAVBAR DROPS IN BELOW THE FULL-SCREEN HERO ON SCROLL */}
      <Navbar />

      {/* 3. BREADCRUMB + SOLAR TORNADO VORTEX */}
      <main ref={contentRef} className="flex-1">
        <UniverseBackground>
          {/* Editorial Breadcrumb & Category Filter Bar */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border/80 pb-5 sm:flex-row sm:items-center">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-3 text-sm"
              >
                <Link
                  to="/"
                  className="font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Home
                </Link>
                <span className="h-4 w-px bg-border" />
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>News & Events</span>
                </span>
              </nav>

              {/* Category Filter Pills (Dynamically derived from Admin-managed events) */}
              {categories && categories.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                          isActive
                            ? "bg-slate-900 text-white shadow-sm dark:bg-primary dark:text-primary-foreground"
                            : "border border-border/80 bg-card/80 text-muted-foreground backdrop-blur-md hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 4. REVOLVING SOLAR-TORNADO CARDS (Wide Top -> Single Card Tip at Bottom) */}
          <div className="relative z-10 px-4 sm:px-6 lg:px-8">
            <NewsTornadoVortex
              items={filteredEvents}
              itemsPerPage={itemsPerPage}
              onPageChangeScrollTarget={contentRef}
            />
          </div>
        </UniverseBackground>
      </main>

      {/* 5. GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}
