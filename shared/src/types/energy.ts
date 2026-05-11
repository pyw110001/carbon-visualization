export type EnergyDataSourceType = "mock" | "api" | "opcua";

export type EnergyDailyRecord = {
  date: string;
  baselineHours: number;
  baselineEnergyKwh: number;
  actualEnergyKwh: number;
  savedEnergyKwh: number;
  carbonReductionKg: number;
  treeEquivalent: number;
};

export type EnergyMetricGroup = {
  actualEnergyKwh: number;
  savedEnergyKwh: number;
  carbonReductionKg: number;
  treeEquivalent: number;
};

export type EnergySummary = {
  today: EnergyMetricGroup;
  week: EnergyMetricGroup;
  month: EnergyMetricGroup;
  total: EnergyMetricGroup;
};

export type EnergyConfig = {
  fullLoadPowerKw: number;
  baselineHoursPerDay: number;
  carbonFactorKgPerKwh: number;
  treeAbsorptionKgPerYear: number;
  dataSource: EnergyDataSourceType;
};

export type RawEnergyReading = {
  date: string;
  baselineHours?: number;
  actualEnergyKwh: number;
};
