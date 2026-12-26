const { rateLimit } = require('express-rate-limit');
const { ExpressError } = require('../utils/ExpressError');

module.exports.loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 Mins
    limit: 5, // Max 5 attempts per window per IP
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (req, res, next) => {
        next(
            new ExpressError(
                429,
                "Too many login attempts. Please try again in 15 minutes."
            )
        );
    },
});
