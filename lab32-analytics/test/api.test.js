import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { Product } from "../src/models/Product.js";
import { startLocalMongo } from "../scripts/local-mongo.js";

let mongo, server, base, id;
const product = {
  name: "UI Icon Pack",
  price: 24.9,
  imageUrl: "/images/icons.svg",
};
before(async () => {
  mongo = await startLocalMongo();
  await connectDatabase(mongo.getUri());
  server = createApp().listen(0, "127.0.0.1");
  await new Promise((resolve) => server.on("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDatabase();
  if (mongo) await mongo.stop();
});
const request = (path = "", method = "GET", body) =>
  fetch(base + "/api/products" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });

test("POST creates a product in MongoDB and returns 201", async () => {
  const response = await request("", "POST", product);
  assert.equal(response.status, 201);
  const body = await response.json();
  id = body.data._id;
  assert.match(id, /^[a-f0-9]{24}$/);
  assert.equal(body.data.price, 24.9);
  assert.equal(await Product.countDocuments(), 1);
});
test("GET list and GET by ID return stored documents", async () => {
  const list = await request();
  assert.equal(list.status, 200);
  assert.equal((await list.json()).data.length, 1);
  const response = await request("/" + id);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.name, product.name);
});
test("PUT validates data and updates the stored document", async () => {
  const response = await request("/" + id, "PUT", {
    ...product,
    name: "UI Icon Pack Pro",
    price: 29.9,
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.price, 29.9);
  assert.equal((await Product.findById(id)).price, 29.9);
});
test("data survives disconnecting and reconnecting Mongoose", async () => {
  await disconnectDatabase();
  await connectDatabase(mongo.getUri());
  assert.equal((await Product.findById(id)).name, "UI Icon Pack Pro");
});
test("400 for invalid body, invalid JSON and malformed ID; 404 for unknown ID", async () => {
  for (const bad of [
    { price: 5 },
    { name: " ", price: 5 },
    { ...product, price: -1 },
    { ...product, price: "24.9" },
    { ...product, admin: true },
  ])
    assert.equal((await request("", "POST", bad)).status, 400);
  assert.equal((await request("/bad-id")).status, 400);
  assert.equal((await request("/000000000000000000000000")).status, 404);
  const malformed = await fetch(base + "/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{broken",
  });
  assert.equal(malformed.status, 400);
});
test("500 is handled without leaking internal error details", async (context) => {
  const mock = context.mock.method(Product, "find", () => {
    throw new Error("private database failure");
  });
  const response = await request();
  assert.equal(response.status, 500);
  assert.equal((await response.json()).error.message, "Internal server error");
  mock.mock.restore();
});
test("DELETE removes the product and subsequent GET returns 404", async () => {
  assert.equal((await request("/" + id, "DELETE")).status, 200);
  assert.equal(await Product.countDocuments(), 0);
  assert.equal((await request("/" + id)).status, 404);
});
