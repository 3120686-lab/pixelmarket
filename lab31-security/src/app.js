import express from 'express';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import reviewsRouter from './routes/reviews.js';
import productsRouter from "./routes/products.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        scriptSrcAttr: ["'none'"],
        objectSrc: ["'none'"],
        connectSrc: ["'self'"],
        upgradeInsecureRequests: null,
      },
    },
  }));
  app.use(express.json({ limit: '100kb' }));
  app.use(express.static(fileURLToPath(new URL('../public/', import.meta.url))));
  app.use('/api/products', reviewsRouter);
  app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
  app.use("/api/products", productsRouter);
  app.use((req, res) =>
    res.status(404).json({ error: { message: "Route not found" } }),
  );
  app.use(errorHandler);
  return app;
}
