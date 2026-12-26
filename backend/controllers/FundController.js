const crypto = require('crypto');

const { FundModel } = require('../models/FundModel');
const { FundTransactionModel } = require('../models/FundTransactionModel');

const { ExpressError } = require('../utils/ExpressError');

module.exports.index = async (req, res) => {
    const { _id: userId, email } = req.user;

    let fundsDetails = await FundModel.findOne({ userId });

    if (!fundsDetails) {
        fundsDetails = await FundModel.create({ userId, email });
    }

    res.status(200).json(fundsDetails);
};

module.exports.add = async (req, res) => {
    const { _id: userId, email } = req.user;
    const { type, amount, method, idempotencyKey } = req.body;

    // Idempotency
    const existingTransaction = await FundTransactionModel.findOne({
        userId,
        idempotencyKey,
    });

    if (existingTransaction) {
        throw new ExpressError(400, "Transaction already processed");
    }

    const transactionId = crypto.randomUUID();

    const newTransaction = new FundTransactionModel({
        userId,
        email,
        type,
        amount,
        method,
        transactionId,
        idempotencyKey,
    });

    await newTransaction.save();
    // console.log(newTransaction);

    await FundModel.findOneAndUpdate(
        { userId }, 
        {
            $inc: {
                availableCash: amount,
                totalDeposits: amount,
            },
            $setOnInsert: {
                userId,
                email,
            },
        },
        { upsert: true, runValidators: true }
    );

    res.status(200).json({ message: `Transaction completed with id: ${transactionId}` });
};

module.exports.withdraw = async (req, res) => {
    const { _id: userId, email } = req.user;
    const { amount, method, idempotencyKey } = req.body;

    // Idempotency check
    const existingTransaction = await FundTransactionModel.findOne({
        userId,
        idempotencyKey,
    });

    if (existingTransaction) {
        throw new ExpressError(400, "Transaction already processed");
    }

    // Atomic balance check + deduction
    const updatedFunds = await FundModel.findOneAndUpdate(
        { userId, availableCash: { $gte: amount } },
        {
            $inc: {
                availableCash: -amount,
                totalWithdrawn: amount,
            },
        },
        { new: true }
    );

    if (!updatedFunds) {
        throw new ExpressError(400, "Insufficient available funds");
    }

    const transactionId = crypto.randomUUID();

    const newTransaction = new FundTransactionModel({
        email,
        userId,
        type: "withdrawal",
        amount,
        method,
        transactionId,
        idempotencyKey,
    });

    await newTransaction.save();

    return res.status(200).json({
        message: `Transaction completed with id: ${transactionId}`,
    });
};
