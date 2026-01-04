const mongoose = require('mongoose');

const transactionRequestScheme = new mongoose.Schema({
    type: {
        type: String,
        require: true,
    },
    expenseCategory: {
        type: String,
    },
    incomeCategory: {
        type: String,
    },
    desc: {
        type: String,
        require: true,
    },
    date: {
        type: String,
    },
    from: {
        type: String,
    },
    mode: {
        type: String,
        default: 'initial-request', // 'initial-request' or 'settlement-request'
    },
    settlementFor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TransactionRequests',
    },
    transaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Transactions',
    },
    requestFrom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        require: true,
    },
    requestTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        require: true,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    amount: {
        type: Number,
        default: 0,
    },
}, { timestamps: true, })

module.exports = mongoose.model('TransactionRequests', transactionRequestScheme)