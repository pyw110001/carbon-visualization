import type { EnergyConfig } from "@carbon-visualization/shared";
import { ApiEnergyDataSource } from "./ApiEnergyDataSource.js";
import type { EnergyDataSource } from "./EnergyDataSource.js";
import { MockEnergyDataSource } from "./MockEnergyDataSource.js";
import { OpcUaEnergyDataSource } from "./OpcUaEnergyDataSource.js";

export const createEnergyDataSource = (type: EnergyConfig["dataSource"]): EnergyDataSource => {
  if (type === "api") return new ApiEnergyDataSource();
  if (type === "opcua") return new OpcUaEnergyDataSource();
  return new MockEnergyDataSource();
};
