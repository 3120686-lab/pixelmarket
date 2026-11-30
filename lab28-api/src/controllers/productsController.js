import { Product } from "../models/Product.js";
import { parseProductBody } from "../middleware/validateProduct.js";

export async function listProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ data: products });
  } catch (error) {
    next(error);
  }
}
export async function getProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product)
      return res.status(404).json({ error: { message: "Product not found" } });
    res.status(200).json({ data: product });
  } catch (error) {
    next(error);
  }
}
export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(parseProductBody(req.body));
    res
      .status(201)
      .location(`/api/products/${product.id}`)
      .json({ data: product });
  } catch (error) {
    next(error);
  }
}
export async function updateProduct(req, res, next) {
  try {
    const data = parseProductBody(req.body);
    const product = await Product.findByIdAndUpdate(req.params.id, data, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product)
      return res.status(404).json({ error: { message: "Product not found" } });
    res.status(200).json({ data: product });
  } catch (error) {
    next(error);
  }
}
export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ error: { message: "Product not found" } });
    res
      .status(200)
      .json({ message: "Product deleted", data: { id: product.id } });
  } catch (error) {
    next(error);
  }
}
