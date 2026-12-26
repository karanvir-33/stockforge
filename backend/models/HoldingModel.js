const { model } = require('mongoose');
const { HoldingSchema } = require('../schemas/HoldingSchema.js');

const HoldingModel = model("holding", HoldingSchema);

module.exports = { HoldingModel };
