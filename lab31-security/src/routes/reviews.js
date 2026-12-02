import { Router } from 'express';
import { Product } from '../models/Product.js';
import { Review } from '../models/Review.js';
import { validateProductId } from '../middleware/validateProduct.js';
import { sanitizeReview } from '../middleware/reviewText.js';

const router = Router();
router.param('id', validateProductId);

async function requireProduct(req, res, next) {
  try {
    if (!(await Product.exists({ _id: req.params.id }))) {
      return res.status(404).json({ error: { message: 'Product not found' } });
    }
    next();
  } catch (error) {
    next(error);
  }
}

router.get('/:id/reviews', requireProduct, async (req, res, next) => {
  try {
    const data = await Review.find({ product: req.params.id })
      .sort({ createdAt: -1 }).limit(50).select('text createdAt').lean();
    res.json({ data });
  } catch (error) { next(error); }
});

router.post('/:id/reviews', requireProduct, async (req, res, next) => {
  try {
    const text = sanitizeReview(req.body?.text);
    if (!text) {
      return res.status(400).json({ error: { message: 'Enter 1–500 characters of review text.' } });
    }
    const review = await Review.create({ product: req.params.id, text });
    res.status(201).json({ data: { _id: review.id, text, createdAt: review.createdAt } });
  } catch (error) { next(error); }
});

export default router;
