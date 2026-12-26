const { Schema } = require("mongoose");

const FundSchema = new Schema(
    {
        // One fund balance document per user
        userId: {
            type: Schema.Types.ObjectId,
            ref: "user",
            required: true,
            unique: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        currency: {
            type: String,
            default: "CAD",
            trim: true,
        },
        availableCash: {
            type: Number,
            default: 0,
            min: 0
        },
        totalDeposits: {
            type: Number,
            default: 0,
            min: 0
        },
        totalWithdrawn: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true
    }
);

module.exports = { FundSchema };
