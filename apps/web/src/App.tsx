import { useEffect, useState } from "react";
import type { EnergyConfig, EnergyDailyRecord, EnergySummary } from "@carbon-visualization/shared";
import { getEnergyConfig, getEnergyDaily, getEnergySummary, simulateEnergy } from "./api/energyApi";
import { CarbonTree } from "./components/CarbonTree";
import { MetricCard } from "./components/MetricCard";
import { SummaryCard } from "./components/SummaryCard";

const emptyMetric = {
  actualEnergyKwh: 0,
  savedEnergyKwh: 0,
  carbonReductionKg: 0,
  treeEquivalent: 0,
};

const emptySummary: EnergySummary = {
  today: emptyMetric,
  week: emptyMetric,
  month: emptyMetric,
  total: emptyMetric,
};

const SparkIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber-800" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 text-sky-800" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M17.5 19H8a5 5 0 1 1 1.1-9.9A6.5 6.5 0 0 1 21 12.7 3.5 3.5 0 0 1 17.5 19Z" />
  </svg>
);

const LeafIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 text-emerald-900" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M21 3C12 3 5 9 5 18c0 2 1 3 3 3 9 0 13-9 13-18Z" />
    <path d="M5 21c4-7 8-10 16-18" />
  </svg>
);

export const App = () => {
  const [summary, setSummary] = useState<EnergySummary>(emptySummary);
  const [daily, setDaily] = useState<EnergyDailyRecord[]>([]);
  const [config, setConfig] = useState<EnergyConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setError(null);
      const [nextConfig, nextDaily, nextSummary] = await Promise.all([
        getEnergyConfig(),
        getEnergyDaily(),
        getEnergySummary(),
      ]);
      setConfig(nextConfig);
      setDaily(nextDaily);
      setSummary(nextSummary);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Unable to load energy data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    const timer = window.setInterval(() => void loadData(), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSimulate = async () => {
    setIsLoading(true);
    await simulateEnergy();
    await loadData();
  };

  const today = summary.today;
  const latestDate = daily.at(-1)?.date ?? "--";

  return (
    <main className="min-h-screen overflow-hidden bg-[#dff8ff] text-emerald-950">
      <div className="scene-bg min-h-screen px-5 py-4 md:px-10">
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black leading-none md:text-5xl">今日低碳成果</h1>
            <p className="mt-1 text-2xl font-extrabold text-teal-700">Today's Carbon Saving</p>
          </div>
          <button
            className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:bg-emerald-800"
            onClick={() => void handleSimulate()}
          >
            Regenerate
          </button>
        </header>

        {error ? (
          <section className="mx-auto mt-10 max-w-3xl rounded-lg bg-white p-8 text-center text-xl font-black text-red-600">
            {error}
          </section>
        ) : (
          <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 pt-4 lg:grid-cols-[1fr_1.1fr_1fr]">
            <div className="space-y-4">
              <MetricCard
                titleZh="今日节电"
                titleEn="Saved Energy"
                value={today.savedEnergyKwh}
                decimals={2}
                unit="kWh"
                icon={<SparkIcon />}
                accent="bg-amber-200"
              />
              <MetricCard
                titleZh="减少碳排放"
                titleEn="Carbon Reduced"
                value={today.carbonReductionKg}
                decimals={2}
                unit="kg CO2"
                icon={<CloudIcon />}
                accent="bg-sky-200"
              />
            </div>

            <div className="rounded-lg bg-white/45 p-3 ring-1 ring-white/70">
              <CarbonTree treeEquivalent={today.treeEquivalent} carbonReductionKg={today.carbonReductionKg} />
              <p className="mx-auto max-w-xl text-center text-lg font-black leading-snug text-emerald-950">
                今天，我们节省的电量让低碳树长出了新的叶子。
              </p>
              <p className="mx-auto mt-1 max-w-xl text-center text-sm font-bold text-teal-700">
                Today, our saved energy helped the carbon tree grow new leaves.
              </p>
            </div>

            <div className="space-y-4">
              <MetricCard
                titleZh="相当于种树"
                titleEn="Trees Grown"
                value={today.treeEquivalent}
                decimals={1}
                unit="棵"
                icon={<LeafIcon />}
                accent="bg-lime-200"
              />
              <div className="rounded-lg bg-white/80 p-4 shadow-soft ring-1 ring-white/80">
                <p className="text-lg font-black">Data Source</p>
                <p className="text-3xl font-black text-emerald-800">{config?.dataSource ?? "mock"}</p>
                <p className="mt-2 text-sm font-bold text-teal-700">Latest day: {latestDate}</p>
                <p className="text-sm font-bold text-teal-700">
                  Baseline: {config?.fullLoadPowerKw ?? 4} kW x {config?.baselineHoursPerDay ?? 8} h
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto mt-4 grid max-w-7xl grid-cols-1 gap-3 md:grid-cols-4">
          <SummaryCard label="Today" subLabel="今日" metric={summary.today} />
          <SummaryCard label="Week" subLabel="本周" metric={summary.week} />
          <SummaryCard label="Month" subLabel="本月" metric={summary.month} />
          <SummaryCard label="Total" subLabel="累计" metric={summary.total} />
        </section>

        {isLoading ? (
          <div className="fixed bottom-5 right-5 rounded-lg bg-white/90 px-4 py-2 text-sm font-black text-teal-800 shadow-soft">
            Loading fresh leaves...
          </div>
        ) : null}
      </div>
    </main>
  );
};
