const Wallet = require('../models/wallets');

exports.createWallet = async (req, res) => {
    const {
        type,
        name,
        icon,
        balance,
    } = req.body;

    const user = req?.data?._id;

    try {
        const data = new Wallet({
            user,
            type,
            name,
            icon,
            balance,
        });

        const savedWallet = await data.save();
        req.io.to(user).emit('wallet-create', savedWallet);
        req.io.to(user).emit('balance-change', true);
        res.status(200).json({ data: savedWallet, message: 'Success', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while creating the wallet', status: false, message: 'Failed', });
    }
}

exports.getAllWallets = async (req, res) => {
    try {
        const wallets = await Wallet.find().sort({ createdAt: -1 });
        res.status(200).json({ data: wallets, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the wallets', status: false, message: 'Failed', });
    }
}

exports.getWalletById = async (req, res) => {
    try {
        const { id } = req.params;
        const wallet = await Wallet.findById(id).populate('user');
        res.status(200).json({ data: wallet, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the wallet', status: false, message: 'Failed', });
    }
}

exports.getAllWalletsByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const wallets = await Wallet.find({ user: id, active: true }, { _id: 1, type: 1, name: 1, icon: 1, balance: 1 }).sort({ name: 1 });
        res.status(200).json({ data: wallets, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the wallets', status: false, message: 'Failed', });
    }
}

exports.updateWallet = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req?.data?._id;

        const {
            type,
            name,
            icon,
            balance,
        } = req.body;

        const wallet = await Wallet.updateOne({ _id: id, }, {
            $set: {
                type,
                name,
                icon,
                balance,
            }
        });

        if (wallet?.modifiedCount > 0) {
            req.io.to(user).emit('wallet-update', wallet);
            req.io.to(user).emit('balance-change', true);
        }

        res.status(200).json({ data: wallet, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the wallets', status: false, message: 'Failed', });
    }
}

exports.removeWallet = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req?.data?._id;

        const wallet = await Wallet.findOneAndDelete({ _id: id, });

        req.io.to(user).emit('wallet-remove', wallet);
        req.io.to(user).emit('balance-change', true);

        res.status(200).json({ data: wallet, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while remove wallet', status: false, message: 'Failed', });
    }
}