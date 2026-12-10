import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  fetchEventsPageData,
  updateEventsPageSection,
  resetEventsPageData,
} from "@/api/eventsPageApi";
import {
  EventsHeroEditor,
  EventsListEditor,
} from "@/components/adminComponents/EventsSectionEditors";
import {
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  CalendarDays,
} from "lucide-react";

const TABS = [
  { key: "eventsList", label: "1. Events & News Feed" },
  { key: "heroData", label: "2. Events Hero Banner" },
];

export default function AdminEventsDashboard() {
  const [pageData, setPageData] = React.useState(null);
  const [activeTab, setActiveTab] = React.useState("eventsList");
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();

    fetchEventsPageData(controller.signal)
      .then((data) => {
        setPageData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setFeedback({
            type: "error",
            message: `Failed to load Events & News data: ${err.message}`,
          });
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const handleSaveSection = async () => {
    if (!pageData) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await updateEventsPageSection(
        activeTab,
        pageData[activeTab] ?? (activeTab === "eventsList" ? [] : {}),
      );
      if (res?.data) setPageData(res.data);
      setFeedback({
        type: "success",
        message:
          res?.message ||
          "Saved to MongoDB! Open /events to view your updated Tornado Vortex.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Error saving Events & News section.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm("Reset Events & News page back to default seed events?")
    ) {
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await resetEventsPageData();
      if (res?.data) setPageData(res.data);
      setFeedback({
        type: "success",
        message: "Events & News restored to default seed data.",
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
        <span>Loading Events & News CMS from MongoDB...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header & Global Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Events & Tornado Content Manager</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Manage Events & News
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={saving}
            onClick={handleReset}
            className="rounded-full"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </Button>

          <Button
            type="button"
            size="sm"
            disabled={saving}
            onClick={handleSaveSection}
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

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-border/80 bg-card/80 p-2 backdrop-blur-md">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setFeedback(null);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-slate-900 text-white shadow-xs dark:bg-amber-500 dark:text-slate-950"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Editor Card */}
      <div className="rounded-3xl border border-border/85 bg-card/90 p-6 shadow-xl backdrop-blur-md sm:p-8">
        {activeTab === "eventsList" && (
          <EventsListEditor
            items={pageData?.eventsList || []}
            onChange={(nextList) =>
              setPageData((prev) => ({ ...prev, eventsList: nextList }))
            }
          />
        )}

        {activeTab === "heroData" && (
          <EventsHeroEditor
            data={pageData?.heroData || {}}
            onChange={(nextHero) =>
              setPageData((prev) => ({ ...prev, heroData: nextHero }))
            }
          />
        )}
      </div>
    </div>
  );
}
