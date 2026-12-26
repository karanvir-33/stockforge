const { HoldingModel } = require('../models/HoldingModel');

module.exports.index = async (req, res) => {
    const { _id: userId } = req.user;
    const allHoldings = await HoldingModel.find({ userId });
    res.status(200).json(allHoldings);
};
