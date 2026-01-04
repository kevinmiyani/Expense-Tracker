const transactionsController = require("../controllers/transactionRequestsController");
const express = require('express');

const router = express.Router();

router.get('/', transactionsController.getAllTransactionRequests);
router.get('/user', transactionsController.getAllTransactionRequestsByUser);
router.get('/user/:friendId', transactionsController.getAllTransactionRequestsForFriendByUser);
router.get('/:id', transactionsController.getTransactionRequestById);

router.post('/user-search', transactionsController.searchTransactionRequestsByUser);

module.exports = router;