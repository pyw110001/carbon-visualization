import type { ReactNode } from "react";
import { AnimatedValue } from "./AnimatedValue";

type MetricTone = "green" | "blue" | "lime";

type MetricCardProps = {
  title: string;
  value: number;
  decimals: number;
  unit: string;
  icon: ReactNode;
  tone: MetricTone;
};

const toneClasses: Record<MetricTone, { card: string; icon: string; value: string; title: string }> = {
  green: {
    card: "border-[#c9b66c]",
    icon: "from-[#a7dc35] via-[#60b92c] to-[#2d8a20]",
    value: "text-[#176414]",
    title: "text-[#1b6418]",
  },
  blue: {
    card: "border-[#88b9e8]",
    icon: "from-[#68d8ff] via-[#1aa5e8] to-[#0866bd]",
    value: "text-[#0b4fac]",
    title: "text-[#104da4]",
  },
  lime: {
    card: "border-[#c9b66c]",
    icon: "from-[#e5f49c] via-[#b4d954] to-[#74a726]",
    value: "text-[#176414]",
    title: "text-[#1b6418]",
  },
};

export const MetricCard = ({ title, value, decimals, unit, icon, tone }: MetricCardProps) => {
  const classes = toneClasses[tone];

  return (
    <article className={`neo-card metric-card ${classes.card}`}>
      <div className={`metric-orb bg-gradient-to-br ${classes.icon}`}>{icon}</div>
      <div className="min-w-0">
        <p className={`text-[clamp(1.05rem,1.6vw,1.7rem)] font-black leading-tight ${classes.title}`}>
          {title}
        </p>
        <div className="mt-2 flex items-end gap-3">
          <span
            className={`metric-number text-[clamp(2.8rem,4.8vw,4.7rem)] font-black leading-none ${classes.value}`}
          >
            <AnimatedValue value={value} decimals={decimals} />
          </span>
          <span className="pb-2 text-[clamp(0.95rem,1.32vw,1.3rem)] font-black text-stone-600">{unit}</span>
        </div>
      </div>
    </article>
  );
};
