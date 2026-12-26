const { Schema } = require('mongoose');

const HoldingSchema = new Schema(
    {
        userId: { 
            type: Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        name: { 
            type: String,
            required: true
        },
        qty: { 
            type: Number,
            required: true,
            default: 0 
        },
        avgPrice: { 
            type: Number,
            required: true,
            default: 0 
        },
    },
    { timestamps: true }
);

// One holding document per (userId, name) pair; up to n documents per user for n distinct assets
HoldingSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = { HoldingSchema };
