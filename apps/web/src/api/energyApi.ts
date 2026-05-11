import type { EnergyConfig, EnergyDailyRecord, EnergySummary } from "@carbon-visualization/shared";

const requestJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

export const getEnergyDaily = () => requestJson<EnergyDailyRecord[]>("/api/energy/daily");
export const getEnergySummary = () => requestJson<EnergySummary>("/api/energy/summary");
export const getEnergyConfig = () => requestJson<EnergyConfig>("/api/config");
export const simulateEnergy = () => requestJson<EnergyDailyRecord[]>("/api/energy/simulate", { method: "POST" });
