const Joi = require('joi');

const JoiNewOrderSchema = Joi.object(
  {
    name: Joi
      .string()
      .trim()
      .min(1)
      .uppercase()
      .required()
      .messages({
        "string.empty": "Asset name is required",
        "any.required": "Asset name is required",
      }),
    qty: Joi
      .number()
      .greater(0)
      .required()
      .messages({
        "number.base": "Quantity must be a number",
        "number.greater": "Quantity must be greater than 0",
        "any.required": "Quantity is required",
      }),
    price: Joi
      .number()
      .min(0.01)
      .required()
      .messages({
        "number.base": "Price must be a number",
        "number.min": "Price must be at least 0.01",
        "any.required": "Price is required",
      }),
    mode: Joi
      .string()
      .valid("Buy", "Sell")
      .required()
      .messages({
        "any.only": "Order mode must be either Buy or Sell",
        "any.required": "Order mode is required",
      }),
    idempotencyKey: Joi
      .string()
      .trim()
      .min(1)
      .max(128)
      .required()
      .messages({
        "string.empty": "Idempotency key is required",
        "any.required": "Idempotency key is required",
      }),
  });

module.exports = { JoiNewOrderSchema };
