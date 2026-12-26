const { ExpressError } = require('../utils/ExpressError');

module.exports.isLoggedIn = (req, res, next) => {
  // console.log(req.user);

  if (!req.isAuthenticated()) {
    return next(new ExpressError(401, "You must be logged in to perform this action!"));
  }

  next();
};
