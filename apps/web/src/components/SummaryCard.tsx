import type { EnergyMetricGroup } from "@carbon-visualization/shared";
import type { ReactNode } from "react";

type SummaryTone = "today" | "week" | "month" | "total";

type SummaryCardProps = {
  label: string;
  metric: EnergyMetricGroup;
  icon: ReactNode;
  tone: SummaryTone;
  treeUnit?: string;
};

const toneClasses: Record<SummaryTone, { card: string; orb: string; title: string; value: string }> = {
  today: {
    card: "summary-today",
    orb: "from-[#ffd947] via-[#f7aa08] to-[#dd7a00]",
    title: "text-[#733110]",
    value: "text-[#e45d18]",
  },
  week: {
    card: "summary-week",
    orb: "from-[#72c9ff] via-[#1f85e8] to-[#0751a6]",
    title: "text-[#094598]",
    value: "text-[#0a4fa8]",
  },
  month: {
    card: "summary-month",
    orb: "from-[#a3df63] via-[#4eae3e] to-[#1d751d]",
    title: "text-[#1d6418]",
    value: "text-[#1b6418]",
  },
  total: {
    card: "summary-total",
    orb: "from-[#ffa34e] via-[#f27a16] to-[#cc4d00]",
    title: "text-[#c84218]",
    value: "text-[#e45d18]",
  },
};

export const SummaryCard = ({ label, metric, icon, tone, treeUnit = "trees" }: SummaryCardProps) => {
  const classes = toneClasses[tone];

  return (
    <article className={`summary-card ${classes.card}`}>
      <div className={`summary-orb bg-gradient-to-br ${classes.orb}`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <div className="mb-3 flex items-center gap-3">
          <p className={`text-[clamp(1.05rem,1.45vw,1.55rem)] font-black leading-none ${classes.title}`}>
            {label}
          </p>
          <div className="h-px flex-1 bg-current opacity-35" />
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className={`summary-number ${classes.value}`}>{metric.savedEnergyKwh.toFixed(1)}</p>
            <p className="summary-unit">kWh</p>
          </div>
          <div className="border-x border-black/15">
            <p className={`summary-number ${classes.value}`}>{metric.carbonReductionKg.toFixed(1)}</p>
            <p className="summary-unit">kg CO2</p>
          </div>
          <div>
            <p className={`summary-number ${classes.value}`}>{metric.treeEquivalent.toFixed(1)}</p>
            <p className="summary-unit">{treeUnit}</p>
          </div>
        </div>
      </div>
    </article>
  );
};
