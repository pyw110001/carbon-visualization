# Carbon Visualization MVP

一个面向儿童及外籍人士的可视化碳排放展示 MVP。项目用 Mock 电量数据模拟灯具系统统计，将节电量换算为碳减排量和等效植树数量，并用明亮、卡通、双语的大屏页面展示。

## Tech Stack

- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS
- Server: Node.js + Express
- Storage: local JSON files
- Animation: Remotion
- API: REST
- Data source architecture: Mock now, future EM HTTP API / OPC UA adapters reserved

## Start

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run dev:web
npm run dev:server
npm run dev:remotion
npm run build
```

Default URLs:

- Web: `http://localhost:5173`
- API: `http://localhost:4100`
- Remotion Studio: started by `npm run dev:remotion`

## API

- `GET /api/health` - health check
- `GET /api/energy/daily` - latest 30 daily records
- `GET /api/energy/summary` - today, week, month, total summary
- `POST /api/energy/simulate` - regenerate mock records
- `GET /api/config` - current conversion config
- `POST /api/config` - update config and regenerate records

Example config body:

```json
{
  "fullLoadPowerKw": 4,
  "baselineHoursPerDay": 8,
  "carbonFactorKgPerKwh": 0.5703,
  "treeAbsorptionKgPerYear": 18,
  "dataSource": "mock"
}
```

## Formulas

All formulas live in `shared/src/calculation/energyCalculations.ts`.

```text
baselineEnergyKwh = fullLoadPowerKw * baselineHours
actualEnergyKwh = data source reading
savedEnergyKwh = max(baselineEnergyKwh - actualEnergyKwh, 0)
carbonReductionKg = savedEnergyKwh * carbonFactorKgPerKwh
treeEquivalent = carbonReductionKg / treeAbsorptionKgPerYear
```

Rounding:

- `savedEnergyKwh`: 2 decimals
- `carbonReductionKg`: 2 decimals
- `treeEquivalent`: 1 decimal

## Project Structure

```text
carbon-visualization/
  apps/
    web/       React display page
    server/    Express REST API and data source services
    remotion/  CarbonTreeComposition and animation components
  shared/      shared TypeScript types and calculation helpers
```

## Future API / OPC UA Integration

The server uses a single `EnergyDataSource` interface:

- `MockEnergyDataSource` generates the current MVP data.
- `ApiEnergyDataSource` is reserved for a future EM software HTTP API.
- `OpcUaEnergyDataSource` is reserved for a future OPC UA client.

To connect a real source later:

1. Implement `getRecentReadings(days, config)` in the adapter.
2. Return `RawEnergyReading[]` with `date`, optional `baselineHours`, and `actualEnergyKwh`.
3. Switch `dataSource` in `POST /api/config` to `"api"` or `"opcua"`.
4. Keep formulas unchanged in the shared calculation service.
