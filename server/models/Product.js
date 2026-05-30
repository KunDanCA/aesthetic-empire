import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  basePrice: { type: Number, required: true },
  category: { type: String, required: true },
  img: { type: String, required: true },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  sizes: [
    {
      label: { type: String, required: true },
      multiplier: { type: Number, required: true }
    }
  ],
  isBestSeller: { type: Boolean, default: false }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;
