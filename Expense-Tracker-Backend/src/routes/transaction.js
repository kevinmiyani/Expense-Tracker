const transactionsController = require("../controllers/transactionsController");
const express = require('express');

const router = express.Router();

router.get('/', transactionsController.getAllTransactions);
router.get('/user', transactionsController.getAllTransactionsByUsers);
router.get('/user/:friendId', transactionsController.getAllTransactionsForFriendByUsers);
router.get('/wallet/:id', transactionsController.walletTransactionsByUsers);
router.get('/:id', transactionsController.getTransactionById);

router.post('/create', transactionsController.createTransaction);
router.post('/create-settlement', transactionsController.createSettlementTransaction);
router.post('/user-search', transactionsController.searchTransactionsByUsers);
router.post('/user-date-range', transactionsController.transactionsBetweenDatesByUsers);
router.post('/user-date-range-graph', transactionsController.transactionsGraphBetweenDatesByUsers);
router.post('/expense-category-graph', transactionsController.expenseGraphBetweenDatesByUsers);
router.post('/income-category-graph', transactionsController.incomeGraphBetweenDatesByUsers);
router.post('/calendar', transactionsController.transactionsByMonth);

router.patch('/:id', transactionsController.modifyTransaction);

router.delete('/:id', transactionsController.removeTransaction);

module.exports = router;