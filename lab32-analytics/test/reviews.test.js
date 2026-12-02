import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { Product } from '../src/models/Product.js';
import { Review } from '../src/models/Review.js';
import { startLocalMongo } from '../scripts/local-mongo.js';

test('review storage and document response enforce safe text handling', async (t) => {
  const mongo = await startLocalMongo();
  t.after(() => mongo.stop());
  await connectDatabase(mongo.getUri());
  t.after(disconnectDatabase);
  const server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  const product = await Product.create({ name: 'Landing Page Template', price: 18 });
  const url = base + '/api/products/' + product.id + '/reviews';
  const post = (text) => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const good = await post('<strong>Useful template</strong> & clear docs.');
  assert.equal(good.status, 201);
  assert.equal((await good.json()).data.text, 'Useful template & clear docs.');
  assert.equal(await Review.countDocuments({ product: product.id }), 1);
  assert.equal((await (await fetch(url)).json()).data[0].text, 'Useful template & clear docs.');
  for (const invalid of ['<b></b>', ' '.repeat(5), 'A'.repeat(501), { content: 'text' }]) {
    assert.equal((await post(invalid)).status, 400);
  }
  const doc = await fetch(base);
  assert.match(doc.headers.get('content-security-policy'), /(?:^|;)script-src 'self'(?:;|$)/);
  assert.match(doc.headers.get('content-security-policy'), /script-src-attr 'none'/);
  assert.equal(doc.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(doc.headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.ok(doc.headers.get('strict-transport-security'));
});
