import "dotenv/config";
import { createApp } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";

try {
  await connectDatabase(process.env.MONGODB_URI);
  const port = Number(process.env.PORT || 3000);
  const server = createApp().listen(port, () =>
    console.log(`PixelMarket API listening on port ${port}`),
  );
  const shutdown = () =>
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
} catch (error) {
  console.error("API startup failed:", error.message);
  process.exitCode = 1;
}
