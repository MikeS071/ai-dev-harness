import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const experiments = [
  { name: "Execution clustering", score: 82 },
  { name: "Slippage model refresh", score: 76 },
  { name: "Risk reweighting", score: 69 },
  { name: "Signal pruning", score: 64 }
];

const notes = [
  "Keep experimental surfaces visually aligned with production pages to reduce future rewrite cost.",
  "Use amber for provisional states, not as a general decorative accent.",
  "Promote successful research into the same shared dashboard primitives instead of custom layouts."
];

export function ResearchPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Hypothesis Queue"
        title="Research Lab"
        description="The starter keeps a dedicated research page so experiments can share the same shell, palette, and interaction patterns as production views."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel
          title="Experiment Scores"
          description="Research panels still follow the same white-surface chart treatment."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={experiments} layout="vertical" margin={{ left: 16 }}>
                <CartesianGrid horizontal={false} stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  width={128}
                />
                <Tooltip />
                <Bar dataKey="score" fill="#2563eb" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Research Notes"
          description="Narrative guidance belongs beside the experiment scorecard, not buried in a separate visual style."
        >
          <ul className="space-y-3">
            {notes.map((note) => (
              <li
                key={note}
                className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600"
              >
                {note}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
