import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";

const feedRows = [
  { venue: "Primary", symbol: "BTC/USD", latency: "42 ms", spread: "0.12%", bias: "Balanced" },
  { venue: "Backup", symbol: "ETH/USD", latency: "58 ms", spread: "0.09%", bias: "Buyer-led" },
  { venue: "Derived", symbol: "SOL/USD", latency: "37 ms", spread: "0.18%", bias: "Seller-led" },
  { venue: "Synthetic", symbol: "DOGE/USD", latency: "61 ms", spread: "0.23%", bias: "Balanced" }
];

const volumeData = [
  { label: "BTC", flow: 92 },
  { label: "ETH", flow: 76 },
  { label: "SOL", flow: 68 },
  { label: "DOGE", flow: 54 }
];

const contextCards = [
  { label: "Regime", value: "Range-bound", tone: "bg-blue-50 text-blue-700 border-blue-100" },
  { label: "Volatility", value: "Moderate", tone: "bg-amber-50 text-amber-700 border-amber-100" },
  {
    label: "Liquidity",
    value: "Healthy",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-100"
  }
];

export function MarketPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Realtime Feeds"
        title="Live Market"
        description="Tables and charts stay dense but readable: white panels, light borders, and a restrained accent palette that communicates state without flooding the page."
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel
          title="Feed Snapshot"
          description="Compact operational data rendered with the default table treatment."
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50">
                <tr>
                  {["Venue", "Symbol", "Latency", "Spread", "Bias"].map((heading) => (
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
                {feedRows.map((row) => (
                  <tr key={`${row.venue}-${row.symbol}`}>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">{row.venue}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.symbol}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.latency}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.spread}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.bias}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Flow Intensity"
          description="Blue is reserved for the primary quantitative accent."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="flow" fill="#2563eb" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {contextCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-3xl border px-5 py-4 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.18)] ${card.tone}`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">{card.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
