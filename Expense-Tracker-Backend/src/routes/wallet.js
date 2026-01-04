const walletsController = require("../controllers/walletsController");
const express = require('express');

const router = express.Router();

router.get('/', walletsController.getAllWallets);
router.get('/user', walletsController.getAllWalletsByUsers);
router.get('/:id', walletsController.getWalletById);

router.post('/create', walletsController.createWallet);

router.patch('/:id', walletsController.updateWallet);

router.delete('/:id', walletsController.removeWallet);

module.exports = router;