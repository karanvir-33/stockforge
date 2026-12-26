const passport = require('passport');

const { UserModel } = require('../models/UserModel');

const { ExpressError } = require("../utils/ExpressError");

module.exports.signup = async (req, res, next) => {
    const { username, email, password } = req.body;

    const existingUser = await UserModel.findOne({
        $or: [{ username }, { email }],
    });

    if (existingUser) {
        throw new ExpressError(400, "Please provide a different username or email.");
    }

    const newUser = new UserModel({
        email: email,
        username: username,
    });

    const regUser = await UserModel.register(newUser, password);

    req.login(regUser, (err) => {

        if (err) {
            return next(
                new ExpressError(500, "Error logging in user, please try again to login.")
            );
        }
        else {
            return res.status(200).json({ message: "Welcome to StockForge" });
        }

    });
};

module.exports.login = (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            return next(new ExpressError(500, "Unable to process login."));
        }

        if (!user) {
            // console.log(info?.message);
            return next(new ExpressError(401, "Invalid credentials"));
        }

        req.login(user, (loginErr) => {
            if (loginErr) {
                return next(new ExpressError(500, "Session error"));
            }

            return res.status(200).json({ message: "Logged in" });
        });

    })(req, res, next);
};

module.exports.logout = (req, res, next) => {
    const isProduction = process.env.NODE_ENV === "production";

    const cookieClearOptions = {
        path: '/',
        httpOnly: true,
        secure: isProduction,
    };

    req.logout((err) => {
        if (err) {
            return next(new ExpressError(500, "Error logging out"));
        }

        if (!req.session) {
            res.clearCookie("connect.sid", cookieClearOptions);
            return res.status(200).json({ message: "Logged out" });
        }

        req.session.destroy((destroyErr) => {
            if (destroyErr) {
                return next(new ExpressError(500, "Error clearing session"));
            }

            res.clearCookie("connect.sid", cookieClearOptions);
            return res.status(200).json({ message: "Logged out" });
        });
    });
};

module.exports.checkSession = (req, res) => {
    return res.status(200).json({
        username: req.user.username
    });
};
