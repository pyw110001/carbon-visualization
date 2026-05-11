import type { EnergyConfig, RawEnergyReading } from "@carbon-visualization/shared";
import type { EnergyDataSource } from "./EnergyDataSource.js";

export class OpcUaEnergyDataSource implements EnergyDataSource {
  readonly type = "opcua" as const;

  async getRecentReadings(_days: number, _config: EnergyConfig): Promise<RawEnergyReading[]> {
    // TODO: Add a real OPC UA client after endpoint, node IDs, auth, and polling
    // rules are known. Do not install an OPC UA package for the MVP mock build.
    throw new Error("OPC UA energy data source is not implemented yet.");
  }
}
