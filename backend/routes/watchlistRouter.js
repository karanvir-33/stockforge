const express = require('express');
const router = express.Router();

const { wrapAsync } = require('../utils/wrapAsync');

const WatchlistController = require('../controllers/WatchlistController');

const { isLoggedIn } = require('../middlewares/auth');

router.get("/", isLoggedIn, wrapAsync(WatchlistController.index));

module.exports = router;
