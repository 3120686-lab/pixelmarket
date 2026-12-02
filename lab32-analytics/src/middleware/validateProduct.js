import { categories } from '../models/categories.js';
import mongoose from "mongoose";

export function validateProductId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ error: { message: "Invalid product ID" } });
  }
  next();
}
export function parseProductBody(body) {
  const invalid = (message) => {
    const error = new Error(message);
    error.status = 400;
    throw error;
  };
  if (!body || typeof body !== "object" || Array.isArray(body))
    invalid("JSON object is required");
  if (
    Object.keys(body).some(
      (key) => !["name", "price", "imageUrl", "category"].includes(key),
    )
  )
    invalid("Unknown product field");
  if (
    typeof body.name !== "string" ||
    !body.name.trim() ||
    body.name.trim().length > 120
  )
    invalid("Name must be a non-empty string up to 120 characters");
  if (
    typeof body.price !== "number" ||
    !Number.isFinite(body.price) ||
    body.price < 0
  )
    invalid("Price must be a non-negative number");
  if (
    body.imageUrl !== undefined &&
    (typeof body.imageUrl !== "string" || body.imageUrl.length > 2048)
  )
    invalid("imageUrl must be a string up to 2048 characters");
  const { category } = body;
  if (category !== undefined && !categories.includes(category)) {
    invalid("Choose a supported product category");
  }
  return {
    ...(category === undefined ? {} : { category }),
    name: body.name.trim(),
    price: body.price,
    imageUrl: body.imageUrl ?? "",
  };
}
