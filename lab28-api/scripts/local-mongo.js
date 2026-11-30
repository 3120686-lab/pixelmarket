import { MongoMemoryServer } from "mongodb-memory-server";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

export async function startLocalMongo({ persistent = false } = {}) {
  const dbPath = persistent ? resolve(".data/mongodb") : undefined;
  if (dbPath) await mkdir(dbPath, { recursive: true });
  return MongoMemoryServer.create({
    binary: { version: "7.0.24" },
    instance: {
      dbName: "pixelmarket",
      ip: "127.0.0.1",
      dbPath,
      args: ["--nounixsocket"],
    },
  });
}
