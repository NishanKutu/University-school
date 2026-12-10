
import ImageUploadDropzone from "@/components/adminComponents/ImageUploadDropzone";
import AdminRepeaterList from "@/components/adminComponents/AdminRepeaterList";
import { Star } from "lucide-react";

const inputCls =
  "w-full rounded-xl border border-border/80 bg-background/90 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20";

const labelCls = "mb-1.5 block text-xs font-semibold text-foreground";

function Field({ label, children }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function moveArrayItem(arr, fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= arr.length) return arr;
  const next = [...arr];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

/* ============================================================================
   1. EVENTS HERO BANNER EDITOR 
   ============================================================================ */
export function EventsHeroEditor({ data = {}, onChange }) {
  const update = (key, val) => onChange({ ...data, [key]: val });

  const updateStat = (key, val) =>
    onChange({
      ...data,
      featuredStat: { ...(data.featuredStat || {}), [key]: val },
    });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Eyebrow Badge">
          <input
            className={inputCls}
            placeholder="e.g. Campus Chronicles & Dispatch"
            value={data.eyebrow || ""}
            onChange={(e) => update("eyebrow", e.target.value)}
          />
        </Field>
        <Field label="Scroll Hint Label">
          <input
            className={inputCls}
            placeholder="e.g. Scroll to Explore the News Tornado"
            value={data.scrollHint || ""}
            onChange={(e) => update("scrollHint", e.target.value)}
          />
        </Field>
        <Field label="Title Highlight (Gold Word)">
          <input
            className={inputCls}
            placeholder="e.g. Find"
            value={data.titleHighlight || ""}
            onChange={(e) => update("titleHighlight", e.target.value)}
          />
        </Field>
        <Field label="Title Main Text">
          <input
            className={inputCls}
            placeholder="e.g. news & events happening in our campus."
            value={data.titleMain || ""}
            onChange={(e) => update("titleMain", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Hero Subtitle">
        <textarea
          rows={3}
          className={inputCls}
          value={data.subtitle || ""}
          onChange={(e) => update("subtitle", e.target.value)}
        />
      </Field>

      {/* Featured Stat Pill */}
      <div className="space-y-3 rounded-2xl border border-border/80 bg-background/50 p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">
          Hero Featured Stat Badge
        </h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Stat Number / Value">
            <input
              className={inputCls}
              placeholder="e.g. 40+"
              value={data.featuredStat?.value || ""}
              onChange={(e) => updateStat("value", e.target.value)}
            />
          </Field>
          <Field label="Stat Description Label">
            <input
              className={inputCls}
              placeholder="e.g. Annual Campus Events & Showcases"
              value={data.featuredStat?.label || ""}
              onChange={(e) => updateStat("label", e.target.value)}
            />
          </Field>
        </div>
      </div>

      <ImageUploadDropzone
        label="Optional Hero Backdrop Photo (Leave empty for pure Cosmic Orbit background)"
        folder="stellar_academy/events_hero"
        value={data.backgroundImage || ""}
        onChange={(url) => update("backgroundImage", url)}
      />
    </div>
  );
}

/* ============================================================================
   2. NEWS & EVENTS TORNADO FEED EDITOR
   ============================================================================ */
export function EventsListEditor({ items = [], onChange }) {
  const updateEvent = (idx, key, val) => {
    onChange(items.map((ev, i) => (i === idx ? { ...ev, [key]: val } : ev)));
  };

  return (
    <AdminRepeaterList
      title="Published Events & News"
      subtitle="Click any card header to collapse/expand. New items auto-scroll and focus immediately."
      addLabel="Add Event / News"
      items={items}
      onAdd={() =>
        onChange([
          ...items,
          {
            id: `ev-${Date.now()}`,
            title: "New Campus Event or Announcement",
            slug: "/events",
            category: "Campus Life",
            date: "August 15, 2026",
            time: "10:00 AM – 04:00 PM",
            location: "Main Auditorium",
            image:
              "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
            excerpt: "Short summary displayed on the 3D Tornado card...",
            content: "Full event description and schedule details...",
            featured: false,
          },
        ])
      }
      onRemove={(idx) => onChange(items.filter((_, i) => i !== idx))}
      onMove={(from, to) => onChange(moveArrayItem(items, from, to))}
      getItemTitle={(ev, idx) =>
        `#${idx + 1} • ${ev.title || "Untitled Event"}`
      }
      getItemSubtitle={(ev) =>
        `${ev.category || "Uncategorized"} • ${ev.date || ""}`
      }
      getItemThumb={(ev) => ev.image}
      renderHeaderExtra={(ev, idx) => (
        <label className="mr-1 flex cursor-pointer items-center gap-1.5 rounded-full border border-border/70 bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-foreground">
          <input
            type="checkbox"
            checked={Boolean(ev.featured)}
            onChange={(e) => updateEvent(idx, "featured", e.target.checked)}
            className="h-3.5 w-3.5 rounded accent-amber-500"
          />
          <Star
            className={`h-3 w-3 ${
              ev.featured
                ? "fill-amber-500 text-amber-500"
                : "text-muted-foreground"
            }`}
          />
          <span className="hidden sm:inline">Featured</span>
        </label>
      )}
      renderBody={(ev, idx) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <Field label="Event / News Title">
              <input
                className={inputCls}
                value={ev.title || ""}
                onChange={(e) => updateEvent(idx, "title", e.target.value)}
              />
            </Field>
          </div>
          <Field label="Category">
            <input
              className={inputCls}
              placeholder="e.g. Innovation, Culture, Academics, Sports"
              value={ev.category || ""}
              onChange={(e) => updateEvent(idx, "category", e.target.value)}
            />
          </Field>
          <Field label="Date">
            <input
              className={inputCls}
              placeholder="e.g. May 18, 2026"
              value={ev.date || ""}
              onChange={(e) => updateEvent(idx, "date", e.target.value)}
            />
          </Field>
          <Field label="Time">
            <input
              className={inputCls}
              placeholder="e.g. 10:00 AM – 04:00 PM"
              value={ev.time || ""}
              onChange={(e) => updateEvent(idx, "time", e.target.value)}
            />
          </Field>
          <Field label="Venue / Location">
            <input
              className={inputCls}
              placeholder="e.g. Main Solar Courtyard"
              value={ev.location || ""}
              onChange={(e) => updateEvent(idx, "location", e.target.value)}
            />
          </Field>

          <div className="sm:col-span-3">
            <ImageUploadDropzone
              label="Event Cover Photo"
              folder="stellar_academy/events"
              value={ev.image || ""}
              onChange={(url) => updateEvent(idx, "image", url)}
            />
          </div>

          <div className="sm:col-span-3">
            <Field label="Short Excerpt (Shown on Vortex Cards)">
              <textarea
                rows={2}
                className={inputCls}
                value={ev.excerpt || ""}
                onChange={(e) => updateEvent(idx, "excerpt", e.target.value)}
              />
            </Field>
          </div>

          <div className="sm:col-span-3">
            <Field label="Full Article / Event Details">
              <textarea
                rows={3}
                className={inputCls}
                value={ev.content || ""}
                onChange={(e) => updateEvent(idx, "content", e.target.value)}
              />
            </Field>
          </div>
        </div>
      )}
    />
  );
}
