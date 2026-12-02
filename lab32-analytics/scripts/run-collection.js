import newman from "newman";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { startLocalMongo } from "./local-mongo.js";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { createApp } from "../src/app.js";

const output = resolve(process.env.REPORT_DIR || "reports");
await mkdir(output, { recursive: true });
const mongo = await startLocalMongo();
await connectDatabase(mongo.getUri());
const server = createApp().listen(3000, "127.0.0.1");
await new Promise((resolve) => server.on("listening", resolve));
try {
  const collection = JSON.parse(
    await readFile("postman/PixelMarket.postman_collection.json", "utf8"),
  );
  const summary = await new Promise((resolve, reject) =>
    newman.run(
      {
        collection,
        reporters: ["cli", "json", "htmlextra"],
        reporter: {
          json: { export: output + "/newman.json" },
          htmlextra: {
            export: output + "/newman.html",
            title: "PixelMarket Products API — CRUD",
            showEnvironmentData: true,
            omitHeaders: true,
            omitRequestBodies: true,
          },
        },
      },
      (error, result) => (error ? reject(error) : resolve(result)),
    ),
  );
  await writeFile(
    output + "/result.json",
    JSON.stringify(
      {
        requests: summary.run.stats.requests.total,
        assertions: summary.run.stats.assertions.total,
        failures: summary.run.failures.length,
        database: "MongoDB 7.0.24",
      },
      null,
      2,
    ),
  );
  if (summary.run.failures.length) process.exitCode = 1;
} finally {
  await new Promise((resolve) => server.close(resolve));
  await disconnectDatabase();
  await mongo.stop();
}
