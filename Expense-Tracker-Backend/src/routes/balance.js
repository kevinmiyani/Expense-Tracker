const balanceController = require("../controllers/balanceController");
const express = require('express');

const router = express.Router();

router.get('/', balanceController.getBalanceByUsers);
router.get('/:friendId', balanceController.getDueBalanceByUser);

module.exports = router;