import type {
  EnergyConfig,
  EnergyDailyRecord,
  EnergyMetricGroup,
  RawEnergyReading,
} from "../types/energy.js";

const round = (value: number, digits: number) => {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export const roundKwh = (value: number) => round(value, 2);
export const roundCarbonKg = (value: number) => round(value, 2);
export const roundTreeEquivalent = (value: number) => round(value, 1);

export const calculateDailyRecord = (
  reading: RawEnergyReading,
  config: EnergyConfig,
): EnergyDailyRecord => {
  const baselineHours = reading.baselineHours ?? config.baselineHoursPerDay;
  const baselineEnergyKwh = config.fullLoadPowerKw * baselineHours;
  const actualEnergyKwh = Math.max(reading.actualEnergyKwh, 0);
  const savedEnergyKwh = Math.max(baselineEnergyKwh - actualEnergyKwh, 0);
  const carbonReductionKg = savedEnergyKwh * config.carbonFactorKgPerKwh;
  const treeEquivalent = carbonReductionKg / config.treeAbsorptionKgPerYear;

  return {
    date: reading.date,
    baselineHours: round(baselineHours, 2),
    baselineEnergyKwh: roundKwh(baselineEnergyKwh),
    actualEnergyKwh: roundKwh(actualEnergyKwh),
    savedEnergyKwh: roundKwh(savedEnergyKwh),
    carbonReductionKg: roundCarbonKg(carbonReductionKg),
    treeEquivalent: roundTreeEquivalent(treeEquivalent),
  };
};

export const emptyMetricGroup = (): EnergyMetricGroup => ({
  actualEnergyKwh: 0,
  savedEnergyKwh: 0,
  carbonReductionKg: 0,
  treeEquivalent: 0,
});

export const sumMetricGroup = (records: EnergyDailyRecord[]): EnergyMetricGroup => {
  const totals = records.reduce(
    (acc, record) => ({
      actualEnergyKwh: acc.actualEnergyKwh + record.actualEnergyKwh,
      savedEnergyKwh: acc.savedEnergyKwh + record.savedEnergyKwh,
      carbonReductionKg: acc.carbonReductionKg + record.carbonReductionKg,
      treeEquivalent: acc.treeEquivalent + record.treeEquivalent,
    }),
    emptyMetricGroup(),
  );

  return {
    actualEnergyKwh: roundKwh(totals.actualEnergyKwh),
    savedEnergyKwh: roundKwh(totals.savedEnergyKwh),
    carbonReductionKg: roundCarbonKg(totals.carbonReductionKg),
    treeEquivalent: roundTreeEquivalent(totals.treeEquivalent),
  };
};
