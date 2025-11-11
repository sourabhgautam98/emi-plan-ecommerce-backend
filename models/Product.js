const mongoose = require('mongoose');

const EmiPlanSchema = new mongoose.Schema({
  tenureMonths: { type: Number, required: true },
  monthlyAmount: { type: Number, required: true },
  interestRate: { type: Number, required: true }, 
  description: { type: String }
});

const VariantSchema = new mongoose.Schema({
  name: String, 
  mrp: Number,
  price: Number,
  image: String
});

const ProductSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, 
  name: { type: String, required: true },
  brand: String,
  description: String,
  variants: [VariantSchema],
  emiPlans: [EmiPlanSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
