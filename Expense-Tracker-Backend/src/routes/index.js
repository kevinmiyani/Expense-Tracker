const express = require('express');
const { jwtMiddleware } = require('../config/jwt');

const user = require('./user');
const wallet = require('./wallet');
const transaction = require('./transaction');
const transactionRequest = require('./transaction-requests');
const balance = require('./balance');
const mail = require('./mail');
const appUpdate = require('./app-update');

const router = express.Router();

router.use('/user', user);
router.use('/wallet', jwtMiddleware, wallet);
router.use('/transaction', jwtMiddleware, transaction);
router.use('/transaction-request', jwtMiddleware, transactionRequest);
router.use('/balance', jwtMiddleware, balance);
router.use('/mail', mail);
router.use('/app-update', appUpdate);

module.exports = router;