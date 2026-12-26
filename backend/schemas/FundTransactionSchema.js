const { Schema } = require("mongoose");

const FundTransactionSchema = new Schema(
    {
        // Link each fund transaction to the user account
        userId: {
            type: Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        email: {
            type: String,
            index: true,
            required: true,
            lowercase: true,
            trim: true,
        },
        type: {
            type: String,
            required: true,
            enum: ["deposit", "withdrawal"],
        },
        amount: {
            type: Number,
            required: true,
            min: 1
        },
        currency: {
            type: String,
            default: "CAD",
            trim: true
        },
        method: {
            type: String,
            required: true,
            enum: ["Interac e-Transfer", "Linked Bank Account"],
        },
        transactionId: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        idempotencyKey: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true
    }
);

FundTransactionSchema.index({ userId: -1, idempotencyKey: -1 }, { unique: true });
FundTransactionSchema.index({ userId: -1, createdAt: -1 });

module.exports = { FundTransactionSchema };
