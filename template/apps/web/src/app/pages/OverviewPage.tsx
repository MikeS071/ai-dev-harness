import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { AlertTriangle, ShieldCheck, Sparkles, Target } from "lucide-react";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const progressData = [
  { label: "M0", completion: 18 },
  { label: "M1", completion: 34 },
  { label: "M2", completion: 53 },
  { label: "M3", completion: 67 },
  { label: "M4", completion: 79 },
  { label: "M5", completion: 92 }
];

const focusItems = [
  "Replace placeholder domain vocabulary with the product's real nouns.",
  "Keep OpenAPI, migrations, and sequence docs updated in the same change as code.",
  "Use the dashboard shell as the default visual baseline for every new screen."
];

const activityRows = [
  { name: "README.md", note: "Front-door project narrative aligned", state: "current" },
  {
    name: "docs/openapi/openapi.yaml",
    note: "Contract scaffold ready for expansion",
    state: "watch"
  },
  {
    name: "scripts/bootstrap.sh",
    note: "Dependencies and hooks install in one step",
    state: "stable"
  },
  {
    name: "apps/web/src/app/routes.tsx",
    note: "Data router defines the product shell",
    state: "current"
  }
];

export function OverviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard Overview"
        title="Operator Dashboard"
        description="The starter now ships with a React operator shell that mirrors the Market Trader aesthetic: dark slate navigation, bright work surfaces, and disciplined accent use for status and change."
        actions={
          <>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
              apps/web/src/app/pages
            </span>
            <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
              Layout-driven routing
            </span>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Release Readiness"
          value="92%"
          detail="Starter checkpoints wired and documented."
          delta="+13%"
          deltaLabel="from the previous baseline"
          tone="blue"
          trend="up"
          icon={Target}
        />
        <MetricCard
          label="Coverage Gate"
          value="80%"
          detail="Shared minimum for Go and web test suites."
          delta="Stable"
          deltaLabel="required by CI"
          tone="emerald"
          trend="flat"
          icon={ShieldCheck}
        />
        <MetricCard
          label="Open Issues"
          value="03"
          detail="Remaining starter placeholders to replace per project."
          delta="-2"
          deltaLabel="after the frontend rewrite"
          tone="amber"
          trend="down"
          icon={AlertTriangle}
        />
        <MetricCard
          label="UI Consistency"
          value="1 shell"
          detail="Pages, layout, and tokens now share one visual system."
          delta="+React"
          deltaLabel="replacing the previous frontend stub"
          tone="rose"
          trend="up"
          icon={Sparkles}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel
          title="Delivery Curve"
          description="A starter-friendly performance panel with the same visual logic used in the mockup."
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="overview-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="completion"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#overview-gradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Operator Focus"
          description="Each new project should keep these standards intact when adding product-specific behavior."
        >
          <ul className="space-y-4">
            {focusItems.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600"
              >
                {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Starter Activity"
        description="Core files that shape the generated operator experience."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr>
                {["Path", "Purpose", "State"].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-400"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {activityRows.map((row) => (
                <tr key={row.name}>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{row.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.note}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {row.state}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
