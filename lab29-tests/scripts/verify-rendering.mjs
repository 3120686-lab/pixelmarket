import assert from "node:assert/strict";
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
async function read(path) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200);
  const html = await response.text();
  const match = html.match(
    /<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/,
  );
  assert.ok(match, "Next.js page data must be present in HTML");
  return { html, props: JSON.parse(match[1]).props.pageProps };
}
const first = await read("/products");
const second = await read("/products");
assert.notEqual(first.props.requestId, second.props.requestId);
assert.notEqual(first.props.generatedAt, second.props.generatedAt);
assert.match(first.html, /<h1[^>]*>Find your next creative resource<\/h1>/);
for (const id of [1, 2, 3]) {
  const a = await read("/products/" + id);
  const b = await read("/products/" + id);
  assert.equal(a.html, b.html);
  assert.equal(a.props.builtAt, b.props.builtAt);
  assert.ok(a.html.includes(a.props.product.title));
}
assert.equal((await fetch(base + "/products/999")).status, 404);
console.log(
  "SSR: fresh request data; SSG: three stable HTML pages; unknown ID: 404.",
);
