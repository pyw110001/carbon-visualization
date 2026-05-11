import type { ReactNode } from "react";
import { AnimatedValue } from "./AnimatedValue";

type MetricCardProps = {
  titleZh: string;
  titleEn: string;
  value: number;
  decimals: number;
  unit: string;
  icon: ReactNode;
  accent: string;
};

export const MetricCard = ({
  titleZh,
  titleEn,
  value,
  decimals,
  unit,
  icon,
  accent,
}: MetricCardProps) => (
  <article className="rounded-lg bg-white/88 p-4 shadow-soft ring-1 ring-white/70 backdrop-blur">
    <div className="mb-3 flex items-center gap-3">
      <div className={`grid h-11 w-11 place-items-center rounded-lg ${accent}`}>{icon}</div>
      <div>
        <p className="text-lg font-black leading-tight text-emerald-950">{titleZh}</p>
        <p className="text-sm font-bold leading-tight text-teal-700">{titleEn}</p>
      </div>
    </div>
    <div className="flex items-end gap-2 text-4xl font-black leading-none text-emerald-950">
      <AnimatedValue value={value} decimals={decimals} />
      <span className="pb-1 text-lg font-extrabold text-teal-700">{unit}</span>
    </div>
  </article>
);
