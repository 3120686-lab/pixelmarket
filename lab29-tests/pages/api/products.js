import { getProducts } from '../../lib/products';

export default async function products(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  const catalog = await getProducts();
  return res.json({ data: catalog.map(({ title, price, image }) => ({
    name: title, price, imageUrl: image,
  })) });
}
