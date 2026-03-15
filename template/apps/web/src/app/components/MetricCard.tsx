import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "../../lib/utils";

const toneClasses = {
  blue: {
    panel: "border-blue-100 bg-blue-50",
    icon: "bg-blue-100 text-blue-600",
    text: "text-blue-700"
  },
  emerald: {
    panel: "border-emerald-100 bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-600",
    text: "text-emerald-700"
  },
  rose: {
    panel: "border-rose-100 bg-rose-50",
    icon: "bg-rose-100 text-rose-600",
    text: "text-rose-700"
  },
  amber: {
    panel: "border-amber-100 bg-amber-50",
    icon: "bg-amber-100 text-amber-600",
    text: "text-amber-700"
  }
} as const;

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  delta: string;
  deltaLabel: string;
  tone: keyof typeof toneClasses;
  trend: "up" | "down" | "flat";
  icon: LucideIcon;
}

export function MetricCard({
  label,
  value,
  detail,
  delta,
  deltaLabel,
  tone,
  trend,
  icon: Icon
}: MetricCardProps) {
  const styles = toneClasses[tone];
  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  return (
    <div className={cn("rounded-3xl border p-5", styles.panel)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            {label}
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
          <p className="mt-2 text-sm text-slate-500">{detail}</p>
        </div>
        <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", styles.icon)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-5 flex items-center gap-2 text-sm">
        <TrendIcon className={cn("h-4 w-4", styles.text)} />
        <span className={cn("font-medium", styles.text)}>{delta}</span>
        <span className="text-slate-400">{deltaLabel}</span>
      </div>
    </div>
  );
}
