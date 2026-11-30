import express from "express";
import productsRouter from "./routes/products.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "100kb" }));
  app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
  app.use("/api/products", productsRouter);
  app.use((req, res) =>
    res.status(404).json({ error: { message: "Route not found" } }),
  );
  app.use(errorHandler);
  return app;
}
