const express = require('express');
const router = express.Router();

const { wrapAsync } = require('../utils/wrapAsync');

const UserController = require('../controllers/UserController');

const { validateBody } = require('../middlewares/validate');
const { loginLimiter } = require('../middlewares/loginLimiter');

const { JoiSignupSchema, JoiLoginSchema } = require('../joiSchemas/JoiUserSchema');

const { isLoggedIn } = require('../middlewares/auth');

router.get("/checksession", isLoggedIn, UserController.checkSession);

router.post("/signup", validateBody(JoiSignupSchema), wrapAsync(UserController.signup));

router.post("/login", loginLimiter, validateBody(JoiLoginSchema), wrapAsync(UserController.login));

router.post("/logout", isLoggedIn, wrapAsync(UserController.logout));

module.exports = router;
