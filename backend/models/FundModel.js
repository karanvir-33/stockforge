const { model } = require('mongoose');
const { FundSchema } = require('../schemas/FundSchema');

const FundModel = model("fund", FundSchema);

module.exports = { FundModel };
