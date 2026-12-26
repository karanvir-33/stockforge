const Joi = require('joi');

const JoiAddFundSchema = Joi.object({
  type: Joi
    .string()
    .valid("deposit")
    .required()
    .messages({
      "any.only": "Transaction type must be deposit",
      "any.required": "Transaction type is required",
    }),

  amount: Joi
    .number()
    .positive()
    .min(1)
    .required()
    .messages({
      "number.base": "Amount must be a number",
      "number.min": "Minimum deposit amount is 1",
      "any.required": "Amount is required",
    }),
  method: Joi
    .string()
    .valid("Interac e-Transfer", "Linked Bank Account")
    .required()
    .messages({
      "any.only": "Invalid payment method",
      "any.required": "Payment method is required",
    }),
  idempotencyKey: Joi
    .string()
    .trim()
    .min(1)
    .max(128)
    .required()
    .messages({
      "any.required": "Idempotency key is required",
    }),
});

const JoiWithdrawFundSchema = Joi.object({
  type: Joi
    .string()
    .valid("withdrawal")
    .required()
    .messages({
      "any.only": "Transaction type must be withdrawal",
      "any.required": "Transaction type is required",
    }),
  amount: Joi
    .number()
    .positive()
    .min(1)
    .required()
    .messages({
      "number.base": "Amount must be a number",
      "number.positive": "Withdrawal amount must be greater than 0",
      "number.min": "Minimum withdrawal amount is 1",
      "any.required": "Amount is required",
    }),
  method: Joi
    .string()
    .valid("Interac e-Transfer", "Linked Bank Account")
    .required()
    .messages({
      "any.only": "Invalid payment method",
      "any.required": "Payment method is required",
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

module.exports = {
  JoiAddFundSchema,
  JoiWithdrawFundSchema,
};
