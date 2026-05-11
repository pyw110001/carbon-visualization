import cors from "cors";
import express from "express";
import { configRouter } from "./routes/configRoutes.js";
import { energyRouter, regenerateRecords } from "./routes/energyRoutes.js";
import { loadConfig, loadRecords } from "./services/storage.js";

const app = express();
const port = Number(process.env.PORT ?? 4100);

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/energy", energyRouter);
app.use("/api/config", configRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : "Unknown server error";
  res.status(500).json({ error: message });
});

const bootstrap = async () => {
  const config = await loadConfig();
  const records = await loadRecords();
  if (records.length === 0) {
    await regenerateRecords(config);
  }

  app.listen(port, () => {
    console.log(`Carbon visualization API running at http://localhost:${port}`);
  });
};

void bootstrap();
