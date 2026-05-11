import type { EnergyConfig, RawEnergyReading } from "@carbon-visualization/shared";
import type { EnergyDataSource } from "./EnergyDataSource.js";

const toDateKey = (date: Date) => date.toISOString().slice(0, 10);

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export class MockEnergyDataSource implements EnergyDataSource {
  readonly type = "mock" as const;

  async getRecentReadings(days: number, config: EnergyConfig): Promise<RawEnergyReading[]> {
    const readings: RawEnergyReading[] = [];
    const today = new Date();
    today.setHours(12, 0, 0, 0);

    for (let offset = days - 1; offset >= 0; offset -= 1) {
      const date = new Date(today);
      date.setDate(today.getDate() - offset);

      const day = date.getDay();
      const isWeekend = day === 0 || day === 6;
      const baseline = config.fullLoadPowerKw * config.baselineHoursPerDay;
      const usageRatio = isWeekend ? randomBetween(0.02, 0.22) : randomBetween(0.45, 0.82);
      const actualEnergyKwh = baseline * usageRatio;

      readings.push({
        date: toDateKey(date),
        baselineHours: config.baselineHoursPerDay,
        actualEnergyKwh,
      });
    }

    return readings;
  }
}
