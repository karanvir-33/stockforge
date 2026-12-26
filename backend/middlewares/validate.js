const { ExpressError } = require('../utils/ExpressError.js');

module.exports.validateBody = (joiSchema) => {
    return (req, res, next) => {
        const { error, value } = joiSchema.validate(req.body);
        // console.log(error);

        if (error) {
            return next(new ExpressError(400, error.details[0].message));
        }

        req.body = value;

        return next();
    }
};
