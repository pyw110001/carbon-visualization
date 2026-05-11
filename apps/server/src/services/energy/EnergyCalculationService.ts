import {
  calculateDailyRecord,
  type EnergyConfig,
  type EnergyDailyRecord,
  type RawEnergyReading,
} from "@carbon-visualization/shared";

export class EnergyCalculationService {
  calculateDaily(reading: RawEnergyReading, config: EnergyConfig): EnergyDailyRecord {
    return calculateDailyRecord(reading, config);
  }

  calculateDailyBatch(readings: RawEnergyReading[], config: EnergyConfig): EnergyDailyRecord[] {
    return readings.map((reading) => this.calculateDaily(reading, config));
  }
}
