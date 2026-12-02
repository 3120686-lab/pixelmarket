import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  text: { type: String, required: true, maxlength: 500 },
}, { timestamps: true, versionKey: false });

export const Review = mongoose.model('Review', reviewSchema);
