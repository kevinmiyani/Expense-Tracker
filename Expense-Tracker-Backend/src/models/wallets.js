const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        require: true,
    },
    type: {
        type: String,
        require: true,
        default: 'funds',
    },
    name: {
        type: String,
        require: true,
    },
    icon: {
        type: String,
    },
    balance: {
        type: Number,
        default: 0,
    },
    active: {
        type: Boolean,
        default: true,
    }
}, { timestamps: true, })

module.exports = mongoose.model('Wallets', walletSchema)