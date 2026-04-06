import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleGetDashboard,
  handleGetTrend,
  handleGetMonthlySummary,
} from "./routes/dashboard";
import { handleGetSettings, handleUpdateSettings } from "./routes/settings";
import {
  handleGetTransactions,
  handleAddTransaction,
} from "./routes/transactions";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Utility routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Dashboard routes
  app.get("/api/dashboard", handleGetDashboard);
  app.get("/api/dashboard/trend", handleGetTrend);
  app.get("/api/dashboard/monthly-summary", handleGetMonthlySummary);

  // Settings routes
  app.get("/api/settings", handleGetSettings);
  app.post("/api/settings", handleUpdateSettings);

  // Transactions routes
  app.get("/api/transactions", handleGetTransactions);
  app.post("/api/transactions", handleAddTransaction);

  return app;
}
