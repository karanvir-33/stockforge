const express = require('express');
const router = express.Router();

const { wrapAsync } = require('../utils/wrapAsync');

const OrderController = require('../controllers/OrderController');

const { validateBody } = require('../middlewares/validate');
const { JoiNewOrderSchema } = require('../joiSchemas/JoiOrderSchema');

const { isLoggedIn } = require('../middlewares/auth');

router.get("/", isLoggedIn, wrapAsync(OrderController.index));

router.post("/neworder", isLoggedIn, validateBody(JoiNewOrderSchema), wrapAsync(OrderController.neworder));

module.exports = router;
