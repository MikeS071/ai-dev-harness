import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const allocationData = [
  { label: "Core", value: 42, color: "#2563eb" },
  { label: "Tactical", value: 24, color: "#059669" },
  { label: "Research", value: 18, color: "#f59e0b" },
  { label: "Cash", value: 16, color: "#e11d48" }
];

const exposureRows = [
  { label: "Net exposure", value: "48%" },
  { label: "Beta", value: "0.84" },
  { label: "Cash buffer", value: "16%" }
];

export function PortfolioPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Capital Shape"
        title="Portfolio"
        description="Pie and list panels use the same white surface treatment so category charts still feel like part of the same system."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel
          title="Allocation Mix"
          description="Accent colors stay consistent across cards, charts, and status labels."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={72}
                  outerRadius={108}
                  paddingAngle={3}
                >
                  {allocationData.map((entry) => (
                    <Cell key={entry.label} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Risk Snapshot"
          description="The right column stays text-led for fast scanning."
        >
          <div className="space-y-3">
            {exposureRows.map((row) => (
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
