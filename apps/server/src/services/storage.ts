import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  defaultEnergyConfig,
  type EnergyConfig,
  type EnergyDailyRecord,
} from "@carbon-visualization/shared";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "..", "data");
const configPath = path.join(dataDir, "config.json");
const recordsPath = path.join(dataDir, "energy-records.json");

const ensureDataDir = async () => {
  await mkdir(dataDir, { recursive: true });
};

const readJson = async <T>(filePath: string, fallback: T): Promise<T> => {
  await ensureDataDir();
  if (!existsSync(filePath)) {
    await writeJson(filePath, fallback);
    return fallback;
  }

  const contents = await readFile(filePath, "utf-8");
  return JSON.parse(contents) as T;
};

const writeJson = async <T>(filePath: string, data: T) => {
  await ensureDataDir();
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
};

export const loadConfig = () => readJson<EnergyConfig>(configPath, defaultEnergyConfig);
export const saveConfig = (config: EnergyConfig) => writeJson(configPath, config);
export const loadRecords = () => readJson<EnergyDailyRecord[]>(recordsPath, []);
export const saveRecords = (records: EnergyDailyRecord[]) => writeJson(recordsPath, records);
