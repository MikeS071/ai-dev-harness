import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Clock3, Layers3, Zap } from "lucide-react";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const latencyData = [
  { label: "09:00", latency: 38 },
  { label: "10:00", latency: 44 },
  { label: "11:00", latency: 41 },
  { label: "12:00", latency: 47 },
  { label: "13:00", latency: 43 }
];

const orders = [
  { id: "ORD-1001", venue: "Primary", route: "maker", status: "filled" },
  { id: "ORD-1002", venue: "Backup", route: "taker", status: "watch" },
  { id: "ORD-1003", venue: "Primary", route: "maker", status: "filled" },
  { id: "ORD-1004", venue: "Synthetic", route: "passive", status: "queued" }
];

export function ExecutionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Routing Layer"
        title="Execution"
        description="Execution views use the same panel and spacing system as analytics pages. Only the data changes; the shell stays stable."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Median Latency"
          value="43 ms"
          detail="Observed over the current operator window."
          delta="-4 ms"
          deltaLabel="after route tuning"
          tone="emerald"
          trend="down"
          icon={Clock3}
        />
        <MetricCard
          label="Fill Quality"
          value="97.4%"
          detail="Share of orders landing inside tolerance."
          delta="+1.8%"
          deltaLabel="compared to last week"
          tone="blue"
          trend="up"
          icon={Zap}
        />
        <MetricCard
          label="Queued Orders"
          value="04"
          detail="Orders still waiting on approvals or market conditions."
          delta="Flat"
          deltaLabel="within normal range"
          tone="amber"
          trend="flat"
          icon={Layers3}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel
          title="Latency Distribution"
          description="Latency stays in a single-emphasis blue treatment."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="latency" fill="#2563eb" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Order Queue"
          description="Table density mirrors the mockup's operator-first approach."
        >
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <span className="font-mono text-xs text-slate-500">{order.id}</span>
                <span className="text-sm font-medium text-slate-900">{order.venue}</span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                  {order.route}
                </span>
                <span className="ml-auto rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
