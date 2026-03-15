import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const services = [
  { name: "api", status: "healthy", latency: "24 ms" },
  { name: "worker", status: "healthy", latency: "39 ms" },
  { name: "scheduler", status: "watch", latency: "71 ms" },
  { name: "notifications", status: "healthy", latency: "31 ms" }
];

const healthData = [
  { label: "09:00", errors: 1 },
  { label: "10:00", errors: 0 },
  { label: "11:00", errors: 2 },
  { label: "12:00", errors: 1 },
  { label: "13:00", errors: 0 }
];

export function HealthPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Runtime Signals"
        title="System Health"
        description="System screens keep the same layout rhythm so operators do not have to relearn the interface when moving from product analytics to infrastructure visibility."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel
          title="Service Status"
          description="Emerald is reserved for healthy states and amber for items requiring attention."
        >
          <div className="space-y-3">
            {services.map((service) => (
              <div
                key={service.name}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <span className="text-sm font-medium text-slate-900">{service.name}</span>
                <span className="text-sm text-slate-500">{service.latency}</span>
                <span
                  className={`ml-auto rounded-full border px-2.5 py-1 text-xs font-medium ${
                    service.status === "healthy"
                      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                      : "border-amber-100 bg-amber-50 text-amber-700"
                  }`}
                >
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Error Trace"
          description="Line charts sit on the same bright work surface used elsewhere in the shell."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={healthData}>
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
                  dataKey="errors"
                  stroke="#e11d48"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
}
