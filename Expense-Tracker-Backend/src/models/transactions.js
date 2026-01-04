const mongoose = require('mongoose');

const transactionScheme = new mongoose.Schema({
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
    mode: {
        type: String,
        default: 'personal',
    },
    splitDistribution: {
        type: String,
    },
    splitWith: [
        {
            _id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Users',
            },
            name: {
                type: String,
            },
            image: {
                type: String,
            },
            amount: {
                type: Number,
            },
            parts: {
                type: Number,
            },
            requestId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'TransactionRequests',
            },
            completed: {
                type: Boolean,
                default: false,
            },
        }
    ],
    transactionId: {
        type: String,
    },
    amount: {
        type: Number,
        default: 0,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        require: true,
    },
    fromWallet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Wallets',
    },
    wallet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Wallets',
        require: true,
    },
    walletInfo: {
        _id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Wallets',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Users',
        },
        type: {
            type: String,
        },
        name: {
            type: String,
        },
        icon: {
            type: String,
        },
        transactionOp: {
            type: String,
        },
        balance: {
            type: Number,
        },
    },
    fromWalletInfo: {
        _id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Wallets',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Users',
        },
        type: {
            type: String,
        },
        name: {
            type: String,
        },
        icon: {
            type: String,
        },
        transactionOp: {
            type: String,
        },
        balance: {
            type: Number,
        },
    },
}, { timestamps: true, })

module.exports = mongoose.model('Transactions', transactionScheme)