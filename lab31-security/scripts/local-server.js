import "dotenv/config";
import { startLocalMongo } from "./local-mongo.js";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { createApp } from "../src/app.js";

const mongo = await startLocalMongo({ persistent: true });
await connectDatabase(mongo.getUri());
const server = createApp().listen(Number(process.env.PORT || 3000), () =>
  console.log(
    "PixelMarket API: local MongoDB, port " + (process.env.PORT || 3000),
  ),
);
const shutdown = () =>
  server.close(async () => {
    await disconnectDatabase();
    await mongo.stop();
    process.exit(0);
  });
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
