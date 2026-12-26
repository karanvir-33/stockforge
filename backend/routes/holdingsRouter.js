const express = require('express');
const router = express.Router();

const { wrapAsync } = require('../utils/wrapAsync');

const HoldingController = require('../controllers/HoldingController');

const { isLoggedIn } = require('../middlewares/auth');

router.get("/", isLoggedIn, wrapAsync(HoldingController.index));

module.exports = router;
