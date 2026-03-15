import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const strategies = [
  {
    name: "Breakout Confirmation",
    summary: "Pairs higher timeframe momentum with controlled entry windows.",
    metrics: ["Sharpe target 1.3", "Max exposure 24%", "Manual review required"]
  },
  {
    name: "Mean Reversion",
    summary: "Filters low-liquidity periods and prefers fast mean reversion windows.",
    metrics: ["Fee-aware exits", "Spread cap 0.20%", "Watch on weekend sessions"]
  },
  {
    name: "Operator Sandbox",
    summary: "Research-only lane for forward tests before promotion to production.",
    metrics: ["Paper only", "No auto-routing", "Hypothesis notes mandatory"]
  }
];

const rolloutRows = [
  { stage: "Research", owner: "Quant", checkpoint: "Hypothesis documented", status: "Current" },
  { stage: "Simulation", owner: "Ops", checkpoint: "PnL drift acceptable", status: "Queued" },
  { stage: "Paper", owner: "Trader", checkpoint: "14 live days collected", status: "Blocked" },
  { stage: "Promotion", owner: "Lead", checkpoint: "Proof criteria met", status: "Pending" }
];

export function StrategiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Playbook Library"
        title="Strategies"
        description="The dashboard shell favors stacked cards with clear summaries, compact metadata, and enough spacing to keep a dense operator view legible."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        {strategies.map((strategy) => (
          <div
            key={strategy.name}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.22)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-slate-900">{strategy.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{strategy.summary}</p>
              </div>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                Active
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              {strategy.metrics.map((metric) => (
                <li key={metric} className="rounded-2xl bg-slate-50 px-3 py-2">
                  {metric}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Panel
        title="Promotion Pipeline"
        description="A single white panel holds rollout status without changing the visual rhythm."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr>
                {["Stage", "Owner", "Checkpoint", "Status"].map((heading) => (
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
              {rolloutRows.map((row) => (
                <tr key={row.stage}>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{row.stage}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.owner}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.checkpoint}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {row.status}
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
