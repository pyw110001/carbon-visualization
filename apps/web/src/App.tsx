import { useEffect, useState } from "react";
import type { EnergyConfig, EnergyDailyRecord, EnergySummary } from "@carbon-visualization/shared";
import { getEnergyConfig, getEnergyDaily, getEnergySummary, simulateEnergy } from "./api/energyApi";
import { CarbonTree } from "./components/CarbonTree";
import { MetricCard } from "./components/MetricCard";
import { SummaryCard } from "./components/SummaryCard";

type Language = "en" | "zh";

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

const copy = {
  en: {
    title: "Today's Carbon Saving",
    savedEnergy: "Saved Energy",
    carbonReduced: "Carbon Reduced",
    treesGrown: "Trees Grown",
    treeUnit: "trees",
    treeLabel: "Carbon Tree",
    messageLabel: "Message",
    message: "Today, our saved energy helped the carbon tree grow new leaves.",
    dataSource: "Data Source",
    baseline: "Baseline",
    latestDay: "Latest day",
    regenerate: "Regenerate",
    language: "中文",
    loading: "Loading fresh leaves...",
    summaries: ["Today", "Week", "Month", "Total"],
  },
  zh: {
    title: "今日低碳成果",
    savedEnergy: "节电量",
    carbonReduced: "减少碳排放",
    treesGrown: "相当于种树",
    treeUnit: "棵",
    treeLabel: "低碳树",
    messageLabel: "消息",
    message: "今天，我们节省的电量让低碳树长出了新的叶子。",
    dataSource: "数据来源",
    baseline: "基准",
    latestDay: "最新日期",
    regenerate: "重新生成",
    language: "EN",
    loading: "正在长出新叶...",
    summaries: ["今天", "本周", "本月", "累计"],
  },
} satisfies Record<Language, Record<string, string | string[]>>;

const SparkIcon = () => (
  <svg viewBox="0 0 48 48" className="h-14 w-14" fill="none">
    <path d="M28 4 10 28h13l-3 16 18-25H25L28 4Z" fill="#ffd643" stroke="#fff6a2" strokeWidth="3" />
    <path d="M14 36c7-2 11-5 14-11" stroke="#3c8f20" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 54 54" className="h-14 w-14" fill="none">
    <path
      d="M37 38H17a10 10 0 1 1 2.4-19.7A13 13 0 0 1 44 25.8 6.2 6.2 0 0 1 37 38Z"
      fill="#35baf3"
      stroke="#e8fbff"
      strokeWidth="3"
    />
    <text x="10" y="34" fill="white" fontSize="15" fontWeight="900">
      CO2
    </text>
    <path d="M35 40c4-3 7-5 12-5-1 5-4 8-9 9" fill="#6fce35" />
  </svg>
);

const TreeIcon = () => (
  <svg viewBox="0 0 54 54" className="h-14 w-14" fill="none">
    <circle cx="27" cy="22" r="14" fill="#52b934" />
    <circle cx="17" cy="27" r="10" fill="#6ad047" />
    <circle cx="36" cy="27" r="10" fill="#389c2d" />
    <path d="M27 29v16" stroke="#8b4b20" strokeWidth="6" strokeLinecap="round" />
    <path d="M18 45h20" stroke="#2d7c24" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
    <circle cx="24" cy="24" r="14" fill="#ffd244" />
    <circle cx="19" cy="22" r="1.8" fill="#8a5200" />
    <circle cx="29" cy="22" r="1.8" fill="#8a5200" />
    <path d="M20 29q4 4 8 0" stroke="#8a5200" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
    <rect x="9" y="12" width="30" height="28" rx="5" fill="white" opacity="0.96" />
    <path d="M9 19h30" stroke="currentColor" strokeWidth="4" />
    <path d="M17 8v8M31 8v8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M17 26h3M24 26h3M31 26h3M17 33h3M24 33h3M31 33h3"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const TrophyIcon = () => (
  <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
    <path d="M16 10h16v10c0 7-4 12-8 12s-8-5-8-12V10Z" fill="white" />
    <path
      d="M16 15H8c0 7 3 11 9 12M32 15h8c0 7-3 11-9 12M24 32v7M17 40h14"
      stroke="white"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") return "en";
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  if (requestedLanguage === "zh") return "zh";
  if (requestedLanguage === "en") return "en";
  return window.localStorage.getItem("carbon-language") === "zh" ? "zh" : "en";
};

export const App = () => {
  const [summary, setSummary] = useState<EnergySummary>(emptySummary);
  const [daily, setDaily] = useState<EnergyDailyRecord[]>([]);
  const [config, setConfig] = useState<EnergyConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  const text = copy[language];
  const summaryLabels = text.summaries as string[];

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

  useEffect(() => {
    window.localStorage.setItem("carbon-language", language);
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  const handleSimulate = async () => {
    setIsLoading(true);
    await simulateEnergy();
    await loadData();
  };

  const latestDate = daily.at(-1)?.date ?? "--";
  const today = summary.today;

  return (
    <main className="carbon-screen">
      <div className="sky-layer" />
      <div className="cloud cloud-a" />
      <div className="cloud cloud-b" />
      <div className="cloud cloud-c" />
      <div className="sun-character" aria-hidden="true">
        <span className="sun-ray ray-1" />
        <span className="sun-ray ray-2" />
        <span className="sun-ray ray-3" />
        <span className="sun-ray ray-4" />
        <span className="sun-eye sun-eye-left" />
        <span className="sun-eye sun-eye-right" />
        <span className="sun-smile" />
      </div>
      <div className="city city-left" />
      <div className="city city-right" />
      <div className="hill hill-back" />
      <div className="hill hill-front" />
      <div className="grass-strip" />

      <section className="relative z-10 grid h-screen grid-rows-[auto_1fr_auto] gap-3 px-[4vw] py-[2.4vh]">
        <header className="flex items-start justify-between gap-4">
          <h1 className="title-3d">
            <span className="title-leaf" />
            {text.title}
            <span className="title-leaf" />
          </h1>
          <div className="header-actions">
            <button
              className="language-toggle"
              aria-label="Switch language"
              onClick={() => setLanguage((current) => (current === "en" ? "zh" : "en"))}
            >
              {text.language}
            </button>
            <button className="regenerate-button" onClick={() => void handleSimulate()}>
              <span className="refresh-mark" aria-hidden="true" />
              {text.regenerate}
            </button>
          </div>
        </header>

        {error ? (
          <div className="grid place-items-center">
            <section className="neo-card max-w-3xl p-8 text-center text-2xl font-black text-red-600">{error}</section>
          </div>
        ) : (
          <section className="main-stage">
            <div className="left-metrics">
              <MetricCard
                title={text.savedEnergy as string}
                value={today.savedEnergyKwh}
                decimals={2}
                unit="kWh"
                icon={<SparkIcon />}
                tone="green"
              />
              <MetricCard
                title={text.carbonReduced as string}
                value={today.carbonReductionKg}
                decimals={2}
                unit="kg CO2"
                icon={<CloudIcon />}
                tone="blue"
              />
            </div>

            <div className="tree-zone">
              <CarbonTree
                treeEquivalent={today.treeEquivalent}
                carbonReductionKg={today.carbonReductionKg}
                label={text.treeLabel as string}
              />
            </div>

            <div className="right-panel">
              <MetricCard
                title={text.treesGrown as string}
                value={today.treeEquivalent}
                decimals={1}
                unit={text.treeUnit as string}
                icon={<TreeIcon />}
                tone="lime"
              />

              <article className="neo-card message-card">
                <div className="leaf-corner" />
                <p className="message-label">{text.messageLabel}</p>
                <div className="message-rule">
                  <span />
                  <strong className="heart-mark" aria-hidden="true" />
                  <span />
                </div>
                <p className="message-text">{text.message}</p>
              </article>

              <article className="neo-card source-card">
                <div className="leaf-corner leaf-corner-small" />
                <p>
                  <strong>{text.dataSource}:</strong> {config?.dataSource ?? "mock"}
                </p>
                <span>
                  {text.baseline}: {config?.fullLoadPowerKw ?? 4} kW x {config?.baselineHoursPerDay ?? 8} h
                </span>
                <span>
                  {text.latestDay}: {latestDate}
                </span>
              </article>
            </div>
          </section>
        )}

        <section className="summary-row">
          <SummaryCard label={summaryLabels[0]} metric={summary.today} icon={<SunIcon />} tone="today" treeUnit={text.treeUnit as string} />
          <SummaryCard label={summaryLabels[1]} metric={summary.week} icon={<CalendarIcon />} tone="week" treeUnit={text.treeUnit as string} />
          <SummaryCard label={summaryLabels[2]} metric={summary.month} icon={<CalendarIcon />} tone="month" treeUnit={text.treeUnit as string} />
          <SummaryCard label={summaryLabels[3]} metric={summary.total} icon={<TrophyIcon />} tone="total" treeUnit={text.treeUnit as string} />
        </section>
      </section>

      {isLoading ? <div className="loading-pill">{text.loading}</div> : null}
    </main>
  );
};
