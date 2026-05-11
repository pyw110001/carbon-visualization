import type { EnergyMetricGroup } from "@carbon-visualization/shared";

type SummaryCardProps = {
  label: string;
  subLabel: string;
  metric: EnergyMetricGroup;
};

export const SummaryCard = ({ label, subLabel, metric }: SummaryCardProps) => (
  <article className="rounded-lg bg-white/70 p-3 ring-1 ring-white/80">
    <p className="text-base font-black text-emerald-950">{label}</p>
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-teal-700">{subLabel}</p>
    <div className="grid grid-cols-3 gap-2 text-center">
      <div>
        <p className="text-xl font-black text-emerald-900">{metric.savedEnergyKwh.toFixed(1)}</p>
        <p className="text-[11px] font-bold text-teal-700">kWh</p>
      </div>
      <div>
        <p className="text-xl font-black text-emerald-900">{metric.carbonReductionKg.toFixed(1)}</p>
        <p className="text-[11px] font-bold text-teal-700">kg CO2</p>
      </div>
      <div>
        <p className="text-xl font-black text-emerald-900">{metric.treeEquivalent.toFixed(1)}</p>
        <p className="text-[11px] font-bold text-teal-700">trees</p>
      </div>
    </div>
  </article>
);
