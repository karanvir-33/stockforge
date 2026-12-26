const express = require('express');
const router = express.Router();

const { wrapAsync } = require('../utils/wrapAsync');

const FundController = require('../controllers/FundController');

const { validateBody } = require('../middlewares/validate.js');
const { JoiAddFundSchema, JoiWithdrawFundSchema } = require('../joiSchemas/JoiFundSchema.js');

const { isLoggedIn } = require('../middlewares/auth');

router.get("/", isLoggedIn, wrapAsync(FundController.index));
router.post("/add", isLoggedIn, validateBody(JoiAddFundSchema), wrapAsync(FundController.add));
router.post("/withdraw", isLoggedIn, validateBody(JoiWithdrawFundSchema), wrapAsync(FundController.withdraw));


module.exports = router;
