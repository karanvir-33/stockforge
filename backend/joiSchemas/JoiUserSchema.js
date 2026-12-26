const Joi = require('joi');

const JoiSignupSchema = Joi.object(
    {
        username: Joi
            .string()
            .trim()
            .min(4)
            .max(50)
            .required()
            .messages({
                "string.empty": "Username is required",
                "string.min": "Username must be at least 4 characters",
                "string.max": "Username must be 50 characters or fewer",
                "any.required": "Username is required",
            }),
        email: Joi
            .string()
            .trim()
            .lowercase()
            .email()
            .required()
            .messages({
                "string.empty": "Email is required",
                "string.email": "Please enter a valid email address",
                "any.required": "Email is required",
            }),
        password: Joi
            .string()
            .trim()
            .min(8)
            .required()
            .messages({
                "string.empty": "Password is required",
                "string.min": "Password must be at least 8 characters",
                "any.required": "Password is required",
            }),
        confPassword: Joi
            .string()
            .trim()
            .valid(Joi.ref("password"))
            .required()
            .messages({
                "any.only": "Please ensure both password fields match.",
                "any.required": "Please confirm your password",
            }),
    }
);

const JoiLoginSchema = Joi.object(
    {
        username: Joi
            .string()
            .trim()
            .min(4)
            .max(50)
            .required()
            .messages({
                "string.empty": "Username is required",
                "any.required": "Username is required",
                "string.min": "Username must be at least 4 characters",
            }),
        password: Joi
            .string()
            .trim()
            .min(8)
            .required()
            .messages({
                "string.empty": "Password is required",
                "string.min": "Password must be at least 8 characters",
                "any.required": "Password is required",
            }),
    }
);

module.exports = {
    JoiSignupSchema,
    JoiLoginSchema
};
