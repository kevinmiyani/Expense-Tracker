const appVersionController = require("../controllers/appVersionController");
const express = require('express');

const router = express.Router();

router.post('/', appVersionController.getAppUpdate);

module.exports = router;