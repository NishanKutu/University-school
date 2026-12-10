import * as React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  ArrowUpRight,
  Orbit,
  PauseCircle,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Star,
} from "lucide-react";

const EMPTY_ITEMS = [];

function buildTornadoTiers(items) {
  const count = items.length;
  if (count === 0) return [];
  if (count === 1) return [[items[0]]];
  if (count <= 4) {
    return [items.slice(0, count - 1), [items[count - 1]]];
  }
  if (count <= 9) {
    const bottom = [items[count - 1]];
    const mid = items.slice(count - 4, count - 1);
    const top = items.slice(0, count - 4);
    return [top, mid, bottom];
  }

  const bottom = [items[count - 1]];
  const lowerMid = items.slice(count - 4, count - 1);
  const upperMid = items.slice(count - 9, count - 4);
  const top = items.slice(0, count - 9);
  return [top, upperMid, lowerMid, bottom];
}

export default function NewsTornadoVortex({
  items = EMPTY_ITEMS,
  itemsPerPage = 7,
  onPageChangeScrollTarget,
}) {
  const stageRef = React.useRef(null);
  const [hoveredId, setHoveredId] = React.useState(null);
  const [manualPause, setManualPause] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);

  const [paginationState, setPaginationState] = React.useState(() => ({
    items,
    itemsPerPage,
    page: 1,
  }));

  // Reset pagination when the source items or page size changes
  if (
    paginationState.items !== items ||
    paginationState.itemsPerPage !== itemsPerPage
  ) {
    setPaginationState({
      items,
      itemsPerPage,
      page: 1,
    });

    setHoveredId(null);
  }

  const currentPage = paginationState.page;

  const setCurrentPage = (page) => {
    setPaginationState((prev) => ({
      ...prev,
      page,
    }));
  };
  const [angle, setAngle] = React.useState(0);

  // Refs for smooth 60fps animation, pointer drag, and inertial momentum
  const angleRef = React.useRef(0);
  const velocityRef = React.useRef(0);
  const isDraggingRef = React.useRef(false);
  const dragMovedRef = React.useRef(false);
  const lastPointerXRef = React.useRef(0);
  const lastPointerTimeRef = React.useRef(0);

  const isPaused = hoveredId !== null || manualPause;
  const isPausedRef = React.useRef(isPaused);
  React.useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Pagination slice calculation
  const safePerPage = Math.max(1, itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(items.length / safePerPage));
  const clampedPage = Math.min(currentPage, totalPages);

  const paginatedItems = React.useMemo(() => {
    const startIdx = (clampedPage - 1) * safePerPage;
    return items.slice(startIdx, startIdx + safePerPage);
  }, [items, clampedPage, safePerPage]);

  // Continuous 60fps loop: combines auto-revolution + drag/scroll inertial velocity
  React.useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let nextAngle = angleRef.current;

      // Apply auto-rotation only when not hovered, paused, or actively dragging
      if (!isPausedRef.current && !isDraggingRef.current) {
        nextAngle += dt * 0.28;
      }

      // Apply residual momentum from drag or horizontal scroll wheel
      if (!isDraggingRef.current && Math.abs(velocityRef.current) > 0.0005) {
        nextAngle += velocityRef.current * dt;
        // Exponential friction damping
        velocityRef.current *= Math.pow(0.04, dt);
      } else if (!isDraggingRef.current) {
        velocityRef.current = 0;
      }

      if (nextAngle !== angleRef.current) {
        angleRef.current = nextAngle;
        setAngle(nextAngle);
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Horizontal trackpad swipe OR Shift + Mouse Wheel scrubbing
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      // Allow normal vertical scrolling unless user scrolls horizontally or holds Shift
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (horizontalDelta !== 0) {
        e.preventDefault();
        const deltaRad = horizontalDelta * 0.0032;
        angleRef.current += deltaRad;
        velocityRef.current = deltaRad * 14;
        setAngle(angleRef.current);
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  // Pointer drag handlers (works whether vortex is moving or paused)
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(0.001, (now - lastPointerTimeRef.current) / 1000);

    if (Math.abs(dx) > 4) {
      dragMovedRef.current = true;
    }

    const deltaRad = dx * 0.0055;
    angleRef.current += deltaRad;
    velocityRef.current = deltaRad / dt;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
    setAngle(angleRef.current);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    setTimeout(() => {
      dragMovedRef.current = false;
    }, 0);
  };

  const handlePageChange = (newPage) => {
    const target = Math.min(totalPages, Math.max(1, newPage));
    if (target === clampedPage) return;
    setCurrentPage(target);
    setHoveredId(null);

    if (onPageChangeScrollTarget?.current) {
      onPageChangeScrollTarget.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const tiers = React.useMemo(
    () => buildTornadoTiers(paginatedItems),
    [paginatedItems],
  );
  const totalTiers = tiers.length;

  if (totalTiers === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-card/85 p-10 text-center backdrop-blur-md">
        <p className="text-sm text-muted-foreground">
          No news or events found in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-360 select-none pt-4 pb-16">
      {/* ---------------- INTERACTION HINT & PAUSE/PLAY CONTROLS ---------------- */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/85 px-4 py-1.5 text-xs text-muted-foreground shadow-xs backdrop-blur-md">
          <Orbit
            className={`h-3.5 w-3.5 text-amber-500 ${
              isPaused && !isDragging ? "" : "animate-spin"
            }`}
          />
          <span>
            {isDragging
              ? "Spinning Vortex Manually..."
              : isPaused
                ? "Vortex Paused — Drag or Shift+Scroll to rotate"
                : "Hover to pause • Drag or Shift+Scroll to spin"}
          </span>
          <MoveHorizontal className="hidden h-3.5 w-3.5 text-amber-500/80 sm:inline" />
        </div>

        <button
          type="button"
          onClick={() => setManualPause((prev) => !prev)}
          aria-label={
            manualPause ? "Resume tornado rotation" : "Pause tornado rotation"
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/85 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400"
        >
          {manualPause ? (
            <>
              <PlayCircle className="h-3.5 w-3.5 text-amber-500" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <PauseCircle className="h-3.5 w-3.5 text-amber-500" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      {/* ---------------- DRAGGABLE / SCROLLABLE TORNADO VORTEX STAGE ---------------- */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative flex flex-col items-center gap-6 md:gap-8 touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Central Vertical Tornado Axis Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-1/2 -z-10 w-1 -translate-x-1/2 bg-linear-to-b from-amber-500/30 via-sky-500/20 to-amber-500/40 blur-sm"
        />

        {tiers.map((tierItems, tierIdx) => {
          const funnelRatio =
            totalTiers === 1
              ? 0
              : (totalTiers - 1 - tierIdx) / (totalTiers - 1);

          const isApexTip = tierItems.length === 1;

          const radiusX = isApexTip ? 0 : 190 + funnelRatio * 340;
          const radiusY = isApexTip ? 0 : 18 + funnelRatio * 26;
          const speedMultiplier = 1 + funnelRatio * 0.45;
          const baseScale = 0.9 + funnelRatio * 0.1;

          return (
            <div
              key={`tier-${tierIdx}`}
              className="relative flex h-95 w-full items-center justify-center sm:h-102.5"
            >
              {/* Faint Orbital Ring Guide */}
              {!isApexTip && (
                <div
                  aria-hidden="true"
                  style={{
                    width: `${Math.min(1260, radiusX * 2 + 280)}px`,
                    height: `${radiusY * 2 + 60}px`,
                  }}
                  className="pointer-events-none absolute rounded-[100%] border border-dashed border-amber-500/20 transition-all duration-500"
                />
              )}

              {tierItems.map((item, itemIdx) => {
                const countInTier = tierItems.length;
                const theta =
                  angle * speedMultiplier +
                  (itemIdx / countInTier) * Math.PI * 2 +
                  tierIdx * 0.7;

                const x = isApexTip ? 0 : Math.sin(theta) * radiusX;
                const y = isApexTip ? 0 : Math.cos(theta) * radiusY;
                const depth = isApexTip ? 1 : Math.cos(theta);

                const isFeatured = Boolean(item.featured);
                const isHovered = hoveredId === item.id;
                const isDimmed = hoveredId !== null && !isHovered;

                const depthScale = isApexTip
                  ? 0.94
                  : baseScale * (0.82 + 0.18 * ((depth + 1) / 2));
                const finalScale = isHovered ? 1.06 : depthScale;
                const depthOpacity = isApexTip
                  ? 1
                  : 0.48 + 0.52 * ((depth + 1) / 2);
                const finalOpacity = isHovered
                  ? 1
                  : isDimmed
                    ? depthOpacity * 0.55
                    : depthOpacity;

                const zIndex = isHovered
                  ? 50
                  : Math.round(20 + depth * 10) + (totalTiers - tierIdx) * 2;

                const tiltDeg = isApexTip
                  ? Math.sin(angle * 1.5) * 2.5
                  : (x / Math.max(1, radiusX)) * 4.5;

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    style={{
                      transform: `translate3d(${x}px, ${y}px, 0) scale(${finalScale}) rotate(${tiltDeg}deg)`,
                      opacity: finalOpacity,
                      zIndex,
                    }}
                    className="absolute w-62.5 sm:w-71.25 md:w-76.25 transition-[box-shadow,opacity] duration-300 will-change-transform"
                  >
                    {(isHovered || isApexTip || isFeatured) && (
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-1.5 -z-10 rounded-2xl blur-md transition-opacity ${
                          isHovered
                            ? "bg-linear-to-tr from-amber-500/50 via-orange-400/30 to-sky-400/30"
                            : isFeatured
                              ? "bg-linear-to-tr from-amber-500/35 via-amber-400/20 to-orange-400/25"
                              : "bg-amber-500/20"
                        }`}
                      />
                    )}

                    <Link
                      to={item.slug || "/events"}
                      draggable={false}
                      onClick={(e) => {
                        if (dragMovedRef.current) {
                          e.preventDefault();
                        }
                      }}
                      className={`group block overflow-hidden rounded-2xl border bg-card/95 backdrop-blur-md transition-colors duration-300 ${
                        isHovered
                          ? "border-amber-500 shadow-[0_24px_60px_-12px_rgba(245,158,11,0.4)]"
                          : isFeatured
                            ? "border-amber-500/65 shadow-[0_14px_40px_-10px_rgba(245,158,11,0.28)] hover:border-amber-500"
                            : "border-border/85 shadow-xl hover:border-amber-500/60"
                      }`}
                    >
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.title}
                          draggable={false}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {item.category && (
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-border/70 bg-background/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            {item.category}
                          </span>
                        )}

                        {isFeatured && (
                          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-[0_0_14px_rgba(245,158,11,0.65)]">
                            <Star className="h-2.5 w-2.5 fill-slate-950" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>

                      <div className="p-5 text-center">
                        <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5 text-amber-500" />
                          <time>{item.date}</time>
                        </div>

                        <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400 sm:text-lg">
                          <span>{item.title}</span>
                          <ArrowUpRight className="ml-1 inline-block h-4 w-4 text-amber-500 opacity-80" />
                        </h3>

                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                          {item.excerpt}
                        </p>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* ---------------- SOLAR ORBITAL PAGINATION CONTROLS ---------------- */}
      {totalPages > 1 && (
        <div className="mt-12 flex flex-col items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/85 p-1.5 shadow-sm backdrop-blur-md">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={clampedPage === 1}
              onClick={() => handlePageChange(clampedPage - 1)}
              aria-label="Previous tornado page"
              className="h-8 w-8 rounded-full hover:bg-amber-500/10 hover:text-amber-600 disabled:opacity-40 dark:hover:text-amber-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const pageNum = idx + 1;
              const isActive = pageNum === clampedPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-label={`Go to page ${pageNum}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`h-8 min-w-8 rounded-full px-2.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={clampedPage === totalPages}
              onClick={() => handlePageChange(clampedPage + 1)}
              aria-label="Next tornado page"
              className="h-8 w-8 rounded-full hover:bg-amber-500/10 hover:text-amber-600 disabled:opacity-40 dark:hover:text-amber-400"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Showing {(clampedPage - 1) * safePerPage + 1}–
            {Math.min(clampedPage * safePerPage, items.length)} of{" "}
            {items.length} stories • Vortex Orbit {clampedPage} of {totalPages}
          </p>
        </div>
      )}
    </div>
  );
}
