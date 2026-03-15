import type { ComponentType } from "react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Cpu,
  FlaskConical,
  LayoutDashboard,
  TrendingUp,
  Zap
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";

interface NavItemDef {
  path: string;
  label: string;
  end?: boolean;
  icon: ComponentType<{ className?: string }>;
}

const navGroups: Array<{ label: string; items: NavItemDef[] }> = [
  {
    label: "Main",
    items: [
      { path: "/", label: "Overview", end: true, icon: LayoutDashboard },
      { path: "/market", label: "Live Market", icon: BarChart3 },
      { path: "/strategies", label: "Strategies", icon: BookOpen }
    ]
  },
  {
    label: "Analytics",
    items: [
      { path: "/performance", label: "Performance", icon: TrendingUp },
      { path: "/execution", label: "Execution", icon: Zap },
      { path: "/portfolio", label: "Portfolio", icon: Briefcase }
    ]
  },
  {
    label: "System",
    items: [
      { path: "/health", label: "System Health", icon: Activity },
      { path: "/research", label: "Research Lab", icon: FlaskConical }
    ]
  }
];

const flatNav = navGroups.flatMap((group) => group.items);

function navItemIsActive(item: NavItemDef, pathname: string) {
  if (item.end) {
    return pathname === item.path;
  }

  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}

function NavItem({ item }: { item: NavItemDef }) {
  return (
    <NavLink
      to={item.path}
      end={item.end}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition-colors",
          isActive
            ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-950/35"
            : "text-slate-300 hover:bg-white/6 hover:text-white"
        )
      }
    >
      {({ isActive }) => (
        <>
          <item.icon
            className={cn(
              "h-4 w-4 shrink-0 transition-colors",
              isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"
            )}
          />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

export function Layout() {
  const location = useLocation();
  const activeItem = flatNav.find((item) => navItemIsActive(item, location.pathname)) ?? flatNav[0];
  const now = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date());

  return (
    <div className="min-h-screen bg-[var(--shell-sidebar)] lg:flex">
      <aside className="hidden w-72 shrink-0 border-r border-white/6 bg-[var(--shell-sidebar)] px-4 py-5 lg:flex lg:flex-col">
        <div className="rounded-3xl border border-[var(--shell-sidebar-border)] bg-white/4 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-950/35">
              <Cpu className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">__PROJECT_NAME__</p>
              <p className="truncate text-xs text-slate-400">Operator Dashboard</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-900/40 bg-emerald-950/35 px-3 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-emerald-300">Live shell active</span>
            <span className="ml-auto text-xs text-slate-500">{now}</span>
          </div>
        </div>

        <nav className="mt-8 flex-1 space-y-6 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-600">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavItem key={item.path} item={item} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="rounded-3xl border border-amber-900/40 bg-amber-950/35 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">
              Design Baseline
            </p>
            <span className="rounded-full bg-amber-500/15 px-2 py-1 text-[11px] font-medium text-amber-300">
              Required
            </span>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-100/85">
            <li>Dark slate sidebar with light canvas content.</li>
            <li>Accent palette limited to blue, emerald, rose, and amber.</li>
            <li>Shared route modules live under `src/app/pages`.</li>
          </ul>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col bg-[var(--shell-main)]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">__PROJECT_NAME__</span>
              <span className="text-slate-300">/</span>
              <span className="font-medium text-slate-900">{activeItem.label}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                React Router data mode
              </span>
              <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                Tailwind v4 shell
              </span>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 pb-4 lg:hidden">
            {flatNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-600"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
