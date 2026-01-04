const shareController = require("../controllers/shareController");
const express = require('express');

const router = express.Router();

router.get('/:id', shareController.getUserById);

module.exports = router;