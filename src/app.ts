import express from "express";
import usersRoutes from "./routes/users.routes.js";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "oka" });
  });

  app.use("/api/users", usersRoutes);

  return app;
}
