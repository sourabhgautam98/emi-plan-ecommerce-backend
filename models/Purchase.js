const mongoose = require('mongoose');

const PurchaseSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  productSlug: { type: String },
  productName: { type: String },
  variant: {
    name: String,
    mrp: Number,
    price: Number,
    image: String
  },
  emiPlan: {
    tenureMonths: Number,
    monthlyAmount: Number,
    interestRate: Number,
    description: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Purchase', PurchaseSchema);
