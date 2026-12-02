import 'dotenv/config';
import { demoProducts } from './demo-catalog.js';

const base = new URL(process.env.API_URL || 'http://127.0.0.1:3000');
const url = new URL('/api/products', base);
const response = await fetch(url);
if (!response.ok) throw new Error('Start the local API before seeding.');
const existing = new Set((await response.json()).data.map(({ name }) => name));
for (const product of demoProducts) {
  if (existing.has(product.name)) continue;
  const created = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!created.ok) throw new Error(`Could not create ${product.name}: HTTP ${created.status}`);
}
console.log('Demo catalog ready');
