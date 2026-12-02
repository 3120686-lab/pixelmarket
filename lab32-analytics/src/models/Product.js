import { categories } from './categories.js';
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 1,
      maxlength: 120,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be non-negative"],
    },
    category: { type: String, enum: categories, default: "Other" },
    imageUrl: { type: String, default: "", maxlength: 2048 },
  },
  { timestamps: true, versionKey: false, bufferCommands: false },
);

export const Product = mongoose.model("Product", productSchema);
