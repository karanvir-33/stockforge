const { Schema } = require('mongoose');

const OrderSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    qty: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0.01,
    },
    mode: {
      type: String,
      required: true,
      enum: ["Buy", "Sell"],
    },
    status: {
      type: String,
      required: true,
      enum: ["Placed", "Failed"],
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
  { timestamps: true }
);

OrderSchema.index({ userId: -1, idempotencyKey: -1 }, { unique: true });
OrderSchema.index({ userId: -1, createdAt: -1 });

module.exports = { OrderSchema };
