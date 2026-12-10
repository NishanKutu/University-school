import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  fetchHomePageData,
  updateHomePageSection,
  resetHomePageData,
} from "@/api/homePageApi";
import {
  HeroEditor,
  OrbitEditor,
  CourseEditor,
  JoinUsEditor,
  PartnerEditor,
  ScholarshipEditor,
  StoriesEditor,
  NewsEventsEditor,
} from "@/components/adminComponents/HomeSectionEditors";
import {
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react";

const SECTIONS = [
  { key: "heroData", label: "1. Hero Banner" },
  { key: "orbitData", label: "2. Campus Orbit" },
  { key: "courseData", label: "3. Our Courses" },
  { key: "joinUsData", label: "4. Join Us Genie" },
  { key: "partnerData", label: "5. University Partner" },
  { key: "scholarshipData", label: "6. Scholarships" },
  { key: "storiesData", label: "7. Scholar Stories" },
  { key: "newsEventsData", label: "8. News & Events" },
];

export default function AdminDashboard() {
  const [homeData, setHomeData] = React.useState(null);
  const [activeTab, setActiveTab] = React.useState("heroData");
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();

    fetchHomePageData(controller.signal)
      .then((data) => {
        setHomeData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setFeedback({
            type: "error",
            message: `Failed to load Home Page data: ${err.message}`,
          });
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const handleSectionChange = (sectionKey, updatedSection) => {
    setHomeData((prev) => ({
      ...prev,
      [sectionKey]: updatedSection,
    }));
  };

  const handleSaveActiveSection = async () => {
    if (!homeData) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await updateHomePageSection(
        activeTab,
        homeData[activeTab] || {},
      );
      if (res?.data) {
        setHomeData(res.data);
      }
      setFeedback({
        type: "success",
        message:
          res?.message ||
          "Section saved to MongoDB! Refresh the live Home Page to see your changes.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Error saving section.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetAll = async () => {
    if (
      !window.confirm(
        "Reset all 8 Home Page sections back to default seed data?",
      )
    ) {
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await resetHomePageData();
      if (res?.data) setHomeData(res.data);
      setFeedback({
        type: "success",
        message: "Home Page restored to default seed data.",
      });
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center gap-3 text-sm text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
        <span>Loading Home Page CMS from MongoDB...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header & Global Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Home Page Content Manager</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Edit Home Page Sections
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={saving}
            onClick={handleResetAll}
            className="rounded-full"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </Button>

          <Button
            type="button"
            size="sm"
            disabled={saving}
            onClick={handleSaveActiveSection}
            className="rounded-full bg-amber-500 px-6 font-semibold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:bg-amber-400"
          >
            {saving ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="mr-1.5 h-3.5 w-3.5" />
            )}
            <span>Save Section</span>
          </Button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-destructive/40 bg-destructive/10 text-destructive"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* 8-Section Selector Pills */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-border/80 bg-card/80 p-2 backdrop-blur-md">
        {SECTIONS.map((sec) => {
          const isActive = activeTab === sec.key;
          return (
            <button
              key={sec.key}
              type="button"
              onClick={() => {
                setActiveTab(sec.key);
                setFeedback(null);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-slate-900 text-white shadow-xs dark:bg-amber-500 dark:text-slate-950"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {sec.label}
            </button>
          );
        })}
      </div>

      {/* Active Section Form Container */}
      <div className="rounded-3xl border border-border/85 bg-card/90 p-6 shadow-xl backdrop-blur-md sm:p-8">
        {activeTab === "heroData" && (
          <HeroEditor
            data={homeData?.heroData}
            onChange={(val) => handleSectionChange("heroData", val)}
          />
        )}
        {activeTab === "orbitData" && (
          <OrbitEditor
            data={homeData?.orbitData}
            onChange={(val) => handleSectionChange("orbitData", val)}
          />
        )}
        {activeTab === "courseData" && (
          <CourseEditor
            data={homeData?.courseData}
            onChange={(val) => handleSectionChange("courseData", val)}
          />
        )}
        {activeTab === "joinUsData" && (
          <JoinUsEditor
            data={homeData?.joinUsData}
            onChange={(val) => handleSectionChange("joinUsData", val)}
          />
        )}
        {activeTab === "partnerData" && (
          <PartnerEditor
            data={homeData?.partnerData}
            onChange={(val) => handleSectionChange("partnerData", val)}
          />
        )}
        {activeTab === "scholarshipData" && (
          <ScholarshipEditor
            data={homeData?.scholarshipData}
            onChange={(val) => handleSectionChange("scholarshipData", val)}
          />
        )}
        {activeTab === "storiesData" && (
          <StoriesEditor
            data={homeData?.storiesData}
            onChange={(val) => handleSectionChange("storiesData", val)}
          />
        )}
        {activeTab === "newsEventsData" && (
          <NewsEventsEditor
            data={homeData?.newsEventsData}
            onChange={(val) => handleSectionChange("newsEventsData", val)}
          />
        )}
      </div>
    </div>
  );
}
