import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  ChevronsUpDown,
} from "lucide-react";

export default function AdminRepeaterList({
  title,
  subtitle,
  addLabel = "Add Item",
  items = [],
  onAdd,
  onRemove,
  onMove,
  getItemTitle,
  getItemSubtitle,
  getItemThumb,
  renderHeaderExtra,
  renderBody,
  defaultCollapsed = false,
  compact = false,
}) {
  const [collapsedMap, setCollapsedMap] = React.useState({});
  const [highlightedIdx, setHighlightedIdx] = React.useState(null);
  const itemRefs = React.useRef([]);
  const prevLengthRef = React.useRef(items.length);

  // Auto-scroll and focus the first input whenever a new item is appended
  React.useEffect(() => {
    if (items.length > prevLengthRef.current) {
      const newIdx = items.length - 1;
      setCollapsedMap((prev) => ({ ...prev, [newIdx]: false }));
      setHighlightedIdx(newIdx);

      requestAnimationFrame(() => {
        const el = itemRefs.current[newIdx];
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          const firstInput = el.querySelector(
            "input:not([type='file']):not([type='checkbox']), textarea, select",
          );
          if (firstInput) {
            firstInput.focus({ preventScroll: true });
          }
        }
      });

      const timer = setTimeout(() => setHighlightedIdx(null), 1600);
      prevLengthRef.current = items.length;
      return () => clearTimeout(timer);
    }
    prevLengthRef.current = items.length;
  }, [items.length]);

  const isCollapsed = (idx) =>
    collapsedMap[idx] !== undefined ? collapsedMap[idx] : defaultCollapsed;

  const toggleCollapse = (idx) => {
    setCollapsedMap((prev) => ({ ...prev, [idx]: !isCollapsed(idx) }));
  };

  const setAllCollapsed = (val) => {
    const next = {};
    items.forEach((_, idx) => {
      next[idx] = val;
    });
    setCollapsedMap(next);
  };

  const anyExpanded = items.some((_, idx) => !isCollapsed(idx));

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">
            {title} ({items.length})
          </h4>
          {subtitle && (
            <p className="text-[11px] text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {items.length > 1 && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setAllCollapsed(anyExpanded)}
              className="h-8 text-xs text-muted-foreground hover:text-foreground"
            >
              <ChevronsUpDown className="mr-1 h-3.5 w-3.5" />
              <span>{anyExpanded ? "Collapse All" : "Expand All"}</span>
            </Button>
          )}

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onAdd}
            className="border-amber-500/40 hover:border-amber-500 hover:bg-amber-500/10"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5 text-amber-500" />
            <span>{addLabel}</span>
          </Button>
        </div>
      </div>

      {/* Repeater Items */}
      <div className="space-y-3">
        {items.map((item, idx) => {
          const collapsed = isCollapsed(idx);
          const isHighlighted = highlightedIdx === idx;
          const itemTitle = getItemTitle
            ? getItemTitle(item, idx)
            : `Item #${idx + 1}`;
          const itemSub = getItemSubtitle ? getItemSubtitle(item, idx) : "";
          const thumbUrl = getItemThumb ? getItemThumb(item, idx) : "";

          return (
            <div
              key={item?.id || idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`rounded-2xl border transition-all duration-500 ${
                compact ? "bg-card/80 p-3.5" : "bg-background/60 p-4 sm:p-5"
              } ${
                isHighlighted
                  ? "border-amber-500 ring-2 ring-amber-500/30 shadow-[0_0_24px_rgba(245,158,11,0.18)]"
                  : "border-border/80"
              }`}
            >
              {/* Card Accordion Header */}
              <div
                className={`flex items-center justify-between gap-3 ${
                  collapsed ? "" : "border-b border-border/60 pb-3 mb-4"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse(idx)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    {collapsed ? (
                      <ChevronDown className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronUp className="h-3.5 w-3.5" />
                    )}
                  </span>

                  {thumbUrl && (
                    <img
                      src={thumbUrl}
                      alt=""
                      className="h-8 w-11 shrink-0 rounded-md border border-border/70 object-cover"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold uppercase tracking-wider text-foreground">
                      {itemTitle}
                    </p>
                    {collapsed && itemSub && (
                      <p className="truncate text-[11px] text-muted-foreground">
                        {itemSub}
                      </p>
                    )}
                  </div>
                </button>

                {/* Right Controls: Custom Extra + Reorder + Delete */}
                <div className="flex shrink-0 items-center gap-1.5">
                  {renderHeaderExtra && renderHeaderExtra(item, idx)}

                  {onMove && items.length > 1 && (
                    <>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        disabled={idx === 0}
                        onClick={() => onMove(idx, idx - 1)}
                        title="Move Up"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        disabled={idx === items.length - 1}
                        onClick={() => onMove(idx, idx + 1)}
                        title="Move Down"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </Button>
                    </>
                  )}

                  {onRemove && (
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => onRemove(idx)}
                      title="Remove"
                      className="h-7 w-7 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Expanded Form Body */}
              {!collapsed && <div>{renderBody(item, idx)}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
