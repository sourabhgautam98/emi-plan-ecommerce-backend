const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('MONGO_URI not set in env. Copy .env.example to .env and set it.');
  process.exit(1);
}

function parseMongoUri(uri) {
  try {
    const afterAuth = uri.includes('@') ? uri.split('@')[1] : uri.split('//')[1];
    const host = afterAuth.split('/')[0];
    const dbPart = afterAuth.split('/').slice(1).join('/');
    const db = dbPart ? dbPart.split('?')[0] : '';
    return { host, db };
  } catch (e) {
    return { host: '(unknown)', db: '(unknown)' };
  }
}

const _info = parseMongoUri(MONGO_URI);
console.log(`Seeding using Mongo host=${_info.host} db=${_info.db || '(default)'}`);

function ph(text) {

  return `https://placehold.co/400x400?text=${encodeURIComponent(text)}`;
}

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(async () => {
  console.log('Connected to MongoDB - seeding');

  await Product.deleteMany({});

  const products = [
    {
      slug: 'apple-iphone-17-pro-256-silver',
      name: 'Apple iPhone 17 Pro',
      brand: 'Apple',
      description: 'iPhone 17 Pro with AXX chip and superb camera',
      variants: [
        { name: '256GB - Silver', sku: 'IP17P-256-SV', mrp: 159999, price: 149999, image: ph('iPhone 17 Pro 256 Silver') },
        { name: '512GB - Graphite', sku: 'IP17P-512-GR', mrp: 179999, price: 169999, image: ph('iPhone 17 Pro 512 Graphite') }
      ],
      emiPlans: [
        { tenureMonths: 3, monthlyAmount: Math.round(149999/3), interestRate: 0, cashback: '₹2,000 back' },
        { tenureMonths: 6, monthlyAmount: Math.round(149999/6), interestRate: 7.5, cashback: null },
        { tenureMonths: 12, monthlyAmount: Math.round(149999/12), interestRate: 10.5, cashback: '₹3,000 back' }
      ]
    },
    {
      slug: 'samsung-s24-ultra-256-black',
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      description: 'Flagship Samsung phone with stunning display',
      variants: [
        { name: '256GB - Black', sku: 'S24U-256-BK', mrp: 129999, price: 119999, image: ph('Samsung S24 Ultra 256 Black') },
        { name: '512GB - White', sku: 'S24U-512-WH', mrp: 149999, price: 139999, image: ph('Samsung S24 Ultra 512 White') }
      ],
      emiPlans: [
        { tenureMonths: 6, monthlyAmount: Math.round(119999/6), interestRate: 0, cashback: '₹1,500 back' },
        { tenureMonths: 12, monthlyAmount: Math.round(119999/12), interestRate: 9.0, cashback: null },
        { tenureMonths: 24, monthlyAmount: Math.round(119999/24), interestRate: 11.0, cashback: null }
      ]
    },
    {
      slug: 'oneplus-13-pro-256-blue',
      name: 'OnePlus 13 Pro',
      brand: 'OnePlus',
      description: 'Smooth OxygenOS, fast charging',
      variants: [
        { name: '256GB - Blue', sku: 'OP13P-256-BL', mrp: 89999, price: 79999, image: ph('OnePlus 13 Pro 256 Blue') },
        { name: '128GB - Green', sku: 'OP13P-128-GN', mrp: 74999, price: 69999, image: ph('OnePlus 13 Pro 128 Green') }
      ],
      emiPlans: [
        { tenureMonths: 3, monthlyAmount: Math.round(79999/3), interestRate: 0, cashback: null },
        { tenureMonths: 6, monthlyAmount: Math.round(79999/6), interestRate: 5.0, cashback: '₹500 back' },
        { tenureMonths: 9, monthlyAmount: Math.round(79999/9), interestRate: 8.5, cashback: null }
      ]
    }
  ];

  const inserted = await Product.insertMany(products);
  console.log('Seed complete - inserted', Array.isArray(inserted) ? inserted.length : '(unknown count)');
  await mongoose.disconnect();
}).catch(err => {
  console.error(err);
});
