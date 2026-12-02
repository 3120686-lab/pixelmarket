import { Router } from 'express';
import { Product } from '../models/Product.js';
import { categories } from '../models/categories.js';

const router = Router();

router.get('/summary', async (req, res, next) => {
  try {
    const data = await Product.aggregate([
      { $set: { category: { $cond: [{ $in: ['$category', categories] }, '$category', 'Other'] } } },
      { $group: { _id: '$category', averagePrice: { $avg: '$price' }, productCount: { $sum: 1 } } },
      { $project: {
        _id: 0,
        category: '$_id',
        averagePrice: { $round: ['$averagePrice', 2] },
        productCount: 1,
      } },
      { $sort: { category: 1 } },
    ]);
    res.set('Cache-Control', 'no-store');
    res.json({ currency: 'USD', data });
  } catch (error) {
    next(error);
  }
});

export default router;
