import type { EnergyConfig, RawEnergyReading } from "@carbon-visualization/shared";

export type EnergyDataSource = {
  readonly type: EnergyConfig["dataSource"];
  getRecentReadings(days: number, config: EnergyConfig): Promise<RawEnergyReading[]>;
};
