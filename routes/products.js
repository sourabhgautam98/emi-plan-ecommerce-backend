const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Purchase = require('../models/Purchase');

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}, 'name slug brand variants.image variants.price variants.mrp variants.name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:slug/buy', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });

  const { variantIndex, emiIndex, emiPlan: emiFromBody, buyer } = req.body || {};

    let variant = null;
    if (typeof variantIndex === 'number' && product.variants && product.variants[variantIndex]) {
      variant = product.variants[variantIndex];
    }

    let emiPlan = null;
    if (typeof emiIndex === 'number' && product.emiPlans && product.emiPlans[emiIndex]) {
      emiPlan = product.emiPlans[emiIndex];
    } else if (emiFromBody) {
      emiPlan = emiFromBody;
    }

    if (!emiPlan) {
      return res.status(400).json({ message: 'EMI plan not provided or not found' });
    }

    const purchaseDoc = new Purchase({
      product: product._id,
      productSlug: product.slug,
      productName: product.name,
      variant: variant ? {
        name: variant.name,
        mrp: variant.mrp,
        price: variant.price,
        image: variant.image
      } : undefined,
      emiPlan: {
        tenureMonths: emiPlan.tenureMonths,
        monthlyAmount: emiPlan.monthlyAmount,
        interestRate: emiPlan.interestRate,
        description: emiPlan.description
      },
      buyer: buyer || {}
    });

    const saved = await purchaseDoc.save();
    res.status(201).json({ message: 'Purchase saved', purchase: saved });
  } catch (err) {
    console.error('Error saving purchase:', err);
    res.status(500).json({ message: 'Failed to save purchase', error: err.message });
  }
});

module.exports = router;
