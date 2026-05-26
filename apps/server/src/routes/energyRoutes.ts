import { Router } from "express";
import type { EnergyConfig } from "@carbon-visualization/shared";
import { EnergyCalculationService } from "../services/energy/EnergyCalculationService.js";
import { EnergySummaryService } from "../services/energy/EnergySummaryService.js";
import { createEnergyDataSource } from "../services/energy/dataSourceFactory.js";
import { loadConfig, loadRecords, saveRecords } from "../services/storage.js";

export const energyRouter = Router();

const calculationService = new EnergyCalculationService();
const summaryService = new EnergySummaryService();

export const regenerateRecords = async (config?: EnergyConfig) => {
  const nextConfig = config ?? (await loadConfig());
  const dataSource = createEnergyDataSource(nextConfig.dataSource);
  const readings = await dataSource.getRecentReadings(30, nextConfig);
  const records = calculationService.calculateDailyBatch(readings, nextConfig);
  await saveRecords(records);
  return records;
};

const ensureRecords = async () => {
  const records = await loadRecords();
  const todayKey = new Date().toISOString().slice(0, 10);
  const latestRecord = records.at(-1);
  if (records.length > 0 && latestRecord?.date === todayKey) return records;
  return regenerateRecords();
};

energyRouter.get("/daily", async (_req, res, next) => {
  try {
    res.json(await ensureRecords());
  } catch (error) {
    next(error);
  }
});

energyRouter.get("/summary", async (_req, res, next) => {
  try {
    const records = await ensureRecords();
    res.json(summaryService.createSummary(records));
  } catch (error) {
    next(error);
  }
});

energyRouter.post("/simulate", async (_req, res, next) => {
  try {
    res.json(await regenerateRecords());
  } catch (error) {
    next(error);
  }
});
