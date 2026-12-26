const crypto = require('crypto');

const { HoldingModel } = require('../models/HoldingModel');
const { OrderModel } = require('../models/OrderModel');
const { FundModel } = require('../models/FundModel');

const { ExpressError } = require('../utils/ExpressError');

const executeBuy = async (userId, orderCost) => {
    const updatedFunds = await FundModel.findOneAndUpdate(
        { userId, availableCash: { $gte: orderCost } },
        {
            $inc: {
                availableCash: -orderCost,
            },
        },
        { new: true }
    );

    return updatedFunds ? 'Placed' : 'Failed';
};

const executeSell = async (userId, name, qty, orderCost) => {
    // Decrement holding quantity atomically first so two concurrent sells cannot oversell
    const updatedHolding = await HoldingModel.findOneAndUpdate(
        { userId, name, qty: { $gte: qty } },
        {
            $inc: {
                qty: -qty,
            },
        },
        { new: true }
    );

    if (!updatedHolding) {
        return 'Failed';
    }

    await FundModel.findOneAndUpdate(
        { userId },
        {
            $inc: {
                availableCash: orderCost,
            },
        }
    );

    if (updatedHolding.qty === 0) {
        await HoldingModel.findByIdAndDelete(updatedHolding._id);
    }

    return 'Placed';
};

const updateBuyHolding = async (userId, name, qty, price) => {
    const existingHolding = await HoldingModel.findOne({ userId, name });

    if (existingHolding) {
        const newQty = existingHolding.qty + qty;
        const totalCost = existingHolding.avgPrice * existingHolding.qty + price * qty;

        existingHolding.qty = newQty;
        existingHolding.avgPrice = totalCost / newQty;
        await existingHolding.save();
    } else {
        const newHolding = new HoldingModel({
            userId,
            name,
            qty,
            avgPrice: price,
        });

        await newHolding.save();
    }
};

module.exports.index = async (req, res) => {
    const { _id: userId } = req.user;
    const allOrders = await OrderModel.find({ userId }).sort({ createdAt: -1 });
    return res.status(200).json(allOrders);
};

module.exports.neworder = async (req, res) => {
    const { _id: userId } = req.user;
    const { name, qty, price, mode, idempotencyKey } = req.body;

    // Idempotency check
    const existingOrder = await OrderModel.findOne({
        userId,
        idempotencyKey,
    });

    if (existingOrder) {
        throw new ExpressError(400, 'Order already processed');
    }

    const orderCost = qty * price;
    const transactionId = crypto.randomUUID();
    let orderStatus = 'Failed';

    if (mode === 'Buy') {
        orderStatus = await executeBuy(userId, orderCost);

        if (orderStatus === 'Placed') {
            await updateBuyHolding(userId, name, qty, price);
        }
    } else {
        orderStatus = await executeSell(userId, name, qty, orderCost);
    }

    const newOrder = new OrderModel({
        userId,
        name,
        qty,
        price,
        mode,
        status: orderStatus,
        transactionId,
        idempotencyKey,
    });

    await newOrder.save();

    if (orderStatus === 'Failed') {
        throw new ExpressError(
            400,
            mode === 'Sell'
                ? 'Insufficient available holdings'
                : 'Insufficient available funds'
        );
    }

    return res.status(200).json({
        message: `Order placed with id: ${transactionId}`,
    });
};