import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  fetchContactPageData,
  updateContactPageSection,
  resetContactPageData,
  fetchContactInquiries,
  updateContactInquiryStatus,
  deleteContactInquiry,
} from "@/api/contactPageApi";
import {
  ContactChannelsEditor,
  ContactFormBuilderEditor,
  ContactMapEditor,
  ContactInquiriesInbox,
} from "@/components/adminComponents/ContactSectionEditors";
import {
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
} from "lucide-react";

const TABS = [
  { key: "channels", label: "1. Header & Channels" },
  { key: "form", label: "2. Form Builder" },
  { key: "mapConfig", label: "3. Map & Landmarks" },
  { key: "inquiries", label: "4. Inquiries Inbox" },
];

export default function AdminContactDashboard() {
  const [pageData, setPageData] = React.useState(null);
  const [inquiries, setInquiries] = React.useState([]);
  const [activeTab, setActiveTab] = React.useState("channels");
  const [loading, setLoading] = React.useState(true);
  const [loadingInbox, setLoadingInbox] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState(null);

  const loadInbox = React.useCallback(async () => {
    setLoadingInbox(true);
    try {
      const list = await fetchContactInquiries();
      setInquiries(list);
    } catch (err) {
      console.warn("Could not load inquiries:", err.message);
    } finally {
      setLoadingInbox(false);
    }
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();

    fetchContactPageData(controller.signal)
      .then((data) => {
        setPageData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setFeedback({
            type: "error",
            message: `Failed to load Contact page data: ${err.message}`,
          });
        }
      })
      .finally(() => {
        setLoading(false);
      });

    fetchContactInquiries(controller.signal)
      .then((list) => {
        setInquiries(list);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.warn("Could not load inquiries:", err.message);
        }
      })
      .finally(() => {
        setLoadingInbox(false);
      });

    return () => controller.abort();
  }, []);

  const handleSaveSection = async () => {
    if (!pageData || activeTab === "inquiries") return;
    setSaving(true);
    setFeedback(null);
    try {
      let latestDoc = pageData;

      if (activeTab === "channels") {
        const res1 = await updateContactPageSection(
          "header",
          pageData.header || {},
        );
        const res2 = await updateContactPageSection(
          "contactChannels",
          pageData.contactChannels || [],
        );
        latestDoc = res2?.data || res1?.data || pageData;
      } else if (activeTab === "form") {
        const res1 = await updateContactPageSection(
          "formConfig",
          pageData.formConfig || {},
        );
        const res2 = await updateContactPageSection(
          "formFields",
          pageData.formFields || [],
        );
        latestDoc = res2?.data || res1?.data || pageData;
      } else if (activeTab === "mapConfig") {
        const res = await updateContactPageSection(
          "mapConfig",
          pageData.mapConfig || {},
        );
        latestDoc = res?.data || pageData;
      }

      setPageData(latestDoc);
      setFeedback({
        type: "success",
        message: "Saved to MongoDB! Open /contact to preview live updates.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Error saving Contact page section.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset Contact page back to default seed content?")) {
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await resetContactPageData();
      if (res?.data) setPageData(res.data);
      setFeedback({
        type: "success",
        message: "Contact page restored to default seed data.",
      });
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateContactInquiryStatus(id, status);
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item)),
      );
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    try {
      await deleteContactInquiry(id);
      setInquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center gap-3 text-sm text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
        <span>Loading Contact Page CMS from MongoDB...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header & Global Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <Mail className="h-3.5 w-3.5" />
            <span>Contact, Dynamic Form & Map Manager</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Manage Contact Page
          </h1>
        </div>

        {activeTab !== "inquiries" && (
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
        )}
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
          const newCount =
            tab.key === "inquiries"
              ? inquiries.filter((i) => i.status === "new").length
              : 0;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setFeedback(null);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-slate-900 text-white shadow-xs dark:bg-amber-500 dark:text-slate-950"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              {newCount > 0 && (
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                  {newCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Editor Card */}
      <div className="rounded-3xl border border-border/85 bg-card/90 p-6 shadow-xl backdrop-blur-md sm:p-8">
        {activeTab === "channels" && (
          <ContactChannelsEditor
            header={pageData?.header || {}}
            channels={pageData?.contactChannels || []}
            onChangeHeader={(nextHeader) =>
              setPageData((prev) => ({ ...prev, header: nextHeader }))
            }
            onChangeChannels={(nextChannels) =>
              setPageData((prev) => ({
                ...prev,
                contactChannels: nextChannels,
              }))
            }
          />
        )}

        {activeTab === "form" && (
          <ContactFormBuilderEditor
            formConfig={pageData?.formConfig || {}}
            formFields={pageData?.formFields || []}
            onChangeConfig={(nextCfg) =>
              setPageData((prev) => ({ ...prev, formConfig: nextCfg }))
            }
            onChangeFields={(nextFields) =>
              setPageData((prev) => ({ ...prev, formFields: nextFields }))
            }
          />
        )}

        {activeTab === "mapConfig" && (
          <ContactMapEditor
            data={pageData?.mapConfig || {}}
            onChange={(nextMap) =>
              setPageData((prev) => ({ ...prev, mapConfig: nextMap }))
            }
          />
        )}

        {activeTab === "inquiries" && (
          <ContactInquiriesInbox
            inquiries={inquiries}
            loading={loadingInbox}
            onRefresh={loadInbox}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteInquiry}
          />
        )}
      </div>
    </div>
  );
}
