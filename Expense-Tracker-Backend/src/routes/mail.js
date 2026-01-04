const mailController = require("../controllers/mailController");
const express = require('express');

const router = express.Router();

router.post('/send', mailController.sendMail);

module.exports = router;