import type { EnergyConfig, RawEnergyReading } from "@carbon-visualization/shared";
import type { EnergyDataSource } from "./EnergyDataSource.js";

export class ApiEnergyDataSource implements EnergyDataSource {
  readonly type = "api" as const;

  async getRecentReadings(_days: number, _config: EnergyConfig): Promise<RawEnergyReading[]> {
    // TODO: Connect this to the future EM software HTTP API.
    // Keep the return shape identical to MockEnergyDataSource so summaries and
    // calculations do not change when the data source is switched.
    throw new Error("API energy data source is not implemented yet.");
  }
}
