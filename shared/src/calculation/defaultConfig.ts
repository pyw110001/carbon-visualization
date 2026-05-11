import type { EnergyConfig } from "../types/energy.js";

export const defaultEnergyConfig: EnergyConfig = {
  fullLoadPowerKw: 4,
  baselineHoursPerDay: 8,
  carbonFactorKgPerKwh: 0.5703,
  treeAbsorptionKgPerYear: 18,
  dataSource: "mock",
};
