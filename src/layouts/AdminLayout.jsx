
import { Link, Outlet, useLocation } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Orbit,
  Home,
  CalendarDays,
  Mail,
  ExternalLink,
  Layers,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  {
    label: "Home Page CMS",
    path: "/admin",
    icon: Home,
    badge: "Live",
  },
  {
    label: "Events & Tornado",
    path: "/admin/events",
    icon: CalendarDays,
    badge: "Live",
  },
  {
    label: "Contact & Map",
    path: "/admin/contact",
    icon: Mail,
    badge: "Live",
  },
];

export default function AdminLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* ---------------- LEFT SIDEBAR ---------------- */}
      <aside className="hidden w-68 shrink-0 flex-col border-r border-border/80 bg-card/70 backdrop-blur-md lg:flex">
        {/* Brand Header */}
        <div className="flex h-16 items-center gap-3 border-b border-border/80 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500 border border-amber-500/30">
            <Orbit className="h-5 w-5 animate-[spin_18s_linear_infinite]" />
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight text-foreground">
              Stellar CMS
            </p>
            <p className="text-[11px] text-muted-foreground">
              Universe Admin Console
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 p-4">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Page Modules
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            if (item.disabled) {
              return (
                <div
                  key={item.path}
                  className="flex cursor-not-allowed items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-muted-foreground/60"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  <span className="rounded-full border border-border px-2 py-0.5 text-[10px]">
                    {item.badge}
                  </span>
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? "bg-slate-950/15 text-slate-950"
                        : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Status Card */}
        <div className="border-t border-border/80 p-4">
          <div className="rounded-2xl border border-border/80 bg-background/70 p-3.5 text-xs">
            <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>MongoDB Connected</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Changes saved here update MongoDB immediately and reflect on the
              live site.
            </p>
          </div>
        </div>
      </aside>

      {/* ---------------- MAIN CONTENT SHELL ---------------- */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Command Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/80 bg-background/85 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-bold tracking-tight">
              Admin Control Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full border-border/80 text-xs"
            >
              <a href="/" target="_blank" rel="noreferrer">
                <span>Open Live Site</span>
                <ExternalLink className="ml-1.5 h-3.5 w-3.5 text-amber-500" />
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </header>

        {/* Active Admin Page */}
        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
