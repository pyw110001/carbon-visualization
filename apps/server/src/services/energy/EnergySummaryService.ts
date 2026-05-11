import {
  sumMetricGroup,
  type EnergyDailyRecord,
  type EnergySummary,
} from "@carbon-visualization/shared";

const dateKey = (date: Date) => date.toISOString().slice(0, 10);

const startOfWeek = (date: Date) => {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  const day = next.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + diff);
  return next;
};

export class EnergySummaryService {
  createSummary(records: EnergyDailyRecord[]): EnergySummary {
    const today = new Date();
    const todayKey = dateKey(today);
    const weekStart = startOfWeek(today);
    const month = today.getMonth();
    const year = today.getFullYear();

    const todayRecords = records.filter((record) => record.date === todayKey);
    const weekRecords = records.filter((record) => new Date(`${record.date}T00:00:00`) >= weekStart);
    const monthRecords = records.filter((record) => {
      const recordDate = new Date(`${record.date}T00:00:00`);
      return recordDate.getMonth() === month && recordDate.getFullYear() === year;
    });

    return {
      today: sumMetricGroup(todayRecords),
      week: sumMetricGroup(weekRecords),
      month: sumMetricGroup(monthRecords),
      total: sumMetricGroup(records),
    };
  }
}
