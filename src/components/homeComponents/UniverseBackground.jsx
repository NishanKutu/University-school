

export default function UniverseBackground({ children, className = "" }) {
  return (
    <div className={`relative z-20 overflow-hidden bg-background ${className}`}>
      {/* ---------------- CONTINUOUS MULTI-ORBIT UNIVERSE BACKDROP ---------------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Subtle warm solar ambient wash at top-center */}
        <div className="absolute left-1/2 top-0 h-120 w-215 -translate-x-1/2 rounded-full bg-amber-500/4.5 blur-3xl" />

        {/* Upper-Center Multi-Orbit System */}
        <div className="absolute left-1/2 top-55 -translate-x-1/2 -translate-y-1/2">
          {/* Orbit 1: Inner tight dashed ring with glowing Amber Sun/Planet node */}
          <div className="relative h-105 w-105 animate-[spin_65s_linear_infinite] rounded-full border border-dashed border-foreground/10 md:h-135 md:w-135">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
            <span className="absolute bottom-10 right-12 h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.85)]" />
          </div>

          {/* Orbit 2: Mid solid hairline ring with glowing Sky Planet node */}
          <div className="absolute left-1/2 top-1/2 h-170 w-170 -translate-x-1/2 -translate-y-1/2 animate-[spin_105s_linear_infinite_reverse] rounded-full border border-foreground/[0.07] md:h-215 md:w-215">
            <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
            <span className="absolute top-16 left-24 h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />
          </div>

          {/* Orbit 3: Wide dotted ring with glowing Emerald Planet node */}
          <div className="absolute left-1/2 top-1/2 h-245 w-245 -translate-x-1/2 -translate-y-1/2 animate-[spin_145s_linear_infinite] rounded-full border border-dotted border-foreground/11 md:h-310 md:w-310">
            <span className="absolute bottom-24 left-24 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]" />
            <span className="absolute top-28 right-28 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
          </div>

          {/* Orbit 4: Outer horizon ring */}
          <div className="absolute left-1/2 top-1/2 h-330 w-330 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[4.5 md:h-[1680px] md:w-[1680px]" />
        </div>

        {/* Lower-Offset Secondary Planetary System (Continues universe depth for future sections) */}
        <div className="absolute -right-48 top-[68%] -translate-y-1/2 opacity-90">
          <div className="relative h-130 w-130 animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-foreground/8 md:h-180 md:w-180">
            <span className="absolute -left-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-205 w-205 -translate-x-1/2 -translate-y-1/2 animate-[spin_130s_linear_infinite_reverse] rounded-full border border-dotted border-foreground/8 md:h-270 md:w-270">
            <span className="absolute bottom-20 left-32 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
          </div>
        </div>

        {/* Subtle Glowing Starlight Nodes */}
        <span className="absolute left-[14%] top-[16%] h-1.5 w-1.5 rounded-full bg-amber-400/70 shadow-[0_0_8px_rgba(251,191,36,0.7)]" />
        <span className="absolute right-[16%] top-[24%] h-1.5 w-1.5 rounded-full bg-sky-400/70 shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
        <span className="absolute left-[20%] top-[62%] h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
        <span className="absolute right-[24%] top-[78%] h-1.5 w-1.5 rounded-full bg-amber-400/60 shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
      </div>

      {/* All lower sections render cleanly inside this shared Universe */}
      {children}
    </div>
  );
}
