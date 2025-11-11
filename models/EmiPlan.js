const mongoose = require('mongoose');

const EmiPlanSchema = new mongoose.Schema({
	tenureMonths: { type: Number, required: true },
	monthlyAmount: { type: Number, required: true },
	interestRate: { type: Number, required: true },
	description: { type: String }
});

module.exports = EmiPlanSchema;
