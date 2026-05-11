import { Router } from "express";
import { defaultEnergyConfig, type EnergyConfig } from "@carbon-visualization/shared";
import { saveConfig } from "../services/storage.js";
import { regenerateRecords } from "./energyRoutes.js";

export const configRouter = Router();

const toPositiveNumber = (value: unknown, fallback: number) => {
  const next = Number(value);
  return Number.isFinite(next) && next > 0 ? next : fallback;
};

const normalizeConfig = (input: Partial<EnergyConfig>, current: EnergyConfig): EnergyConfig => ({
  fullLoadPowerKw: toPositiveNumber(input.fullLoadPowerKw, current.fullLoadPowerKw),
  baselineHoursPerDay: toPositiveNumber(input.baselineHoursPerDay, current.baselineHoursPerDay),
  carbonFactorKgPerKwh: toPositiveNumber(
    input.carbonFactorKgPerKwh,
    current.carbonFactorKgPerKwh,
  ),
  treeAbsorptionKgPerYear: toPositiveNumber(
    input.treeAbsorptionKgPerYear,
    current.treeAbsorptionKgPerYear,
  ),
  dataSource: input.dataSource ?? current.dataSource,
});

configRouter.get("/", async (_req, res, next) => {
  try {
    const { loadConfig } = await import("../services/storage.js");
    res.json(await loadConfig());
  } catch (error) {
    next(error);
  }
});

configRouter.post("/", async (req, res, next) => {
  try {
    const { loadConfig } = await import("../services/storage.js");
    const current = await loadConfig();
    const nextConfig = normalizeConfig(req.body ?? {}, current ?? defaultEnergyConfig);
    await saveConfig(nextConfig);
    const records = await regenerateRecords(nextConfig);
    res.json({ config: nextConfig, records });
  } catch (error) {
    next(error);
  }
});
