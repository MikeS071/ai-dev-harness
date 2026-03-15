import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { BarChart3, Gauge, TrendingUp } from "lucide-react";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const performanceData = [
  { label: "Mon", system: 100, benchmark: 98 },
  { label: "Tue", system: 101, benchmark: 99 },
  { label: "Wed", system: 103, benchmark: 100 },
  { label: "Thu", system: 102, benchmark: 100.5 },
  { label: "Fri", system: 105, benchmark: 101.5 }
];

const summaryRows = [
  { label: "Best session", value: "+3.2%" },
  { label: "Worst session", value: "-0.8%" },
  { label: "Current drift", value: "1.5 sigma" }
];

export function PerformancePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Scorecards"
        title="Performance"
        description="Charts stay light, bordered, and consistent with the broader shell. The design language is carried by spacing, palette, and panel rhythm instead of one-off chrome."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Net Return"
          value="+5.2%"
          detail="Model portfolio performance versus initial baseline."
          delta="+1.1%"
          deltaLabel="week over week"
          tone="blue"
          trend="up"
          icon={TrendingUp}
        />
        <MetricCard
          label="Sharpe"
          value="1.46"
          detail="Above the starter proof threshold."
          delta="+0.21"
          deltaLabel="recent improvement"
          tone="emerald"
          trend="up"
          icon={Gauge}
        />
        <MetricCard
          label="Benchmark Gap"
          value="+3.5%"
          detail="Relative spread between the system and reference index."
          delta="+0.7%"
          deltaLabel="since Monday"
          tone="amber"
          trend="up"
          icon={BarChart3}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel
          title="Relative Return"
          description="Primary chart panels should reserve color contrast for the traces that matter."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="system"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="benchmark"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Session Summary"
          description="Secondary insight panels should stay compact and text-led."
        >
          <div className="space-y-3">
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <span className="text-sm text-slate-500">{row.label}</span>
                <span className="text-sm font-semibold text-slate-900">{row.value}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
