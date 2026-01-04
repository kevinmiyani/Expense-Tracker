const mongoose = require('mongoose');
const moment = require('moment');
const Transaction = require('../models/transactions');
const Wallet = require('../models/wallets');
const { balanceCalculation } = require('./balanceController');
const { createTransactionRequest, removeTransactionRequest, completeTransactionRequest } = require('./transactionRequestsController');

const EXPENSE_CATEGORIES = [
    // Basic Living
    { id: 'groceries', name: 'Groceries', color: '#4CAF50', },
    { id: 'rent', name: 'Rent / Mortgage', color: '#FF9800', },
    { id: 'utilities', name: 'Utilities', color: '#00BCD4', },
    { id: 'transportation', name: 'Transportation', color: '#3F51B5', },
    { id: 'fuel', name: 'Fuel / Gas', color: '#FBC02D', },
    { id: 'maintenance', name: 'Home Maintenance', color: '#8D6E63', },

    // Lifestyle
    { id: 'entertainment', name: 'Entertainment', color: '#014421', },
    { id: 'food-drink', name: 'Food & Drink', color: '#FF8A65', },
    { id: 'dining', name: 'Dining', color: '#FF7043', },
    { id: 'shopping', name: 'Shopping', color: '#EC407A', },
    { id: 'clothing', name: 'Clothing', color: '#5C6BC0', },
    { id: 'personal', name: 'Personal', color: '#607D8B', },
    { id: 'subscriptions', name: 'Subscriptions / Streaming', color: '#009688', },
    { id: 'travel', name: 'Travel / Vacation', color: '#9CCC65', },

    // Financial
    { id: 'insurance', name: 'Insurance', color: '#9C27B0', },
    { id: 'loan', name: 'Loan Payments', color: '#D32F2F', },
    { id: 'taxes', name: 'Taxes', color: '#7B1FA2', },
    { id: 'savings', name: 'Savings', color: '#388E3C', },
    { id: 'investments', name: 'Investments', color: '#0288D1', },
    { id: 'bank-charges', name: 'Bank Charges', color: '#F57C00', },

    // Health & Fitness
    { id: 'health', name: 'Health', color: 'rgba(228,32,83,1)', },
    { id: 'pharmacy', name: 'Pharmacy / Medicine', color: '#F06292', },
    { id: 'fitness', name: 'Fitness / Gym', color: '#43A047', },

    // Family & Education
    { id: 'education', name: 'Education / Tuition', color: '#2196F3', },
    { id: 'childcare', name: 'Childcare', color: '#FFCA28', },
    { id: 'gifts', name: 'Gifts / Donations', color: '#AB47BC', },
    { id: 'pets', name: 'Pets', color: '#8E24AA', },

    // Work & Business
    { id: 'office', name: 'Office Supplies', color: '#455A64', },
    { id: 'business', name: 'Business Expenses', color: '#607D8B', },
    { id: 'training', name: 'Professional Training', color: '#7CB342', },
    { id: 'freelance', name: 'Freelance Expenses', color: '#FDD835', },
    { id: 'stationery', name: 'Stationery', color: '#D81B60', },

    // Transportation (Detailed)
    { id: 'public-transport', name: 'Public Transport', color: '#0288D1', },
    { id: 'parking', name: 'Parking / Tolls', color: '#795548', },
    { id: 'vehicle-maintenance', name: 'Vehicle Maintenance', color: '#F4511E', },

    // Miscellaneous
    { id: 'electronics', name: 'Electronics', color: '#3949AB', },
    { id: 'internet', name: 'Internet / Phone', color: '#00ACC1', },
    { id: 'laundry', name: 'Laundry / Cleaning', color: '#9E9D24', },
    { id: 'other', name: 'Other', color: '#9E9E9E', },
];

const INCOME_CATEGORIES = [
    { id: 'salary', name: 'Salary', color: '#00897B' },
    { id: 'business-income', name: 'Business Income', color: '#6D4C41' },
    { id: 'freelance-income', name: 'Freelance / Side Hustle', color: '#546E7A' },
    { id: 'investment-returns', name: 'Investment Returns', color: '#0277BD' },
    { id: 'rental-income', name: 'Rental Income', color: '#5E35B1' },
    { id: 'dividends', name: 'Dividends', color: '#3949AB' },
    { id: 'interest-income', name: 'Interest Income', color: '#8E24AA' },
    { id: 'gift-income', name: 'Gifts Received', color: '#D81B60' },
    { id: 'bonus', name: 'Bonus', color: '#7E57C2' },
    { id: 'tax-refund', name: 'Tax Refund', color: '#455A64' },
    { id: 'pension', name: 'Pension', color: '#5C6BC0' },
    { id: 'pocket-money', name: 'Pocket Money', color: '#4CAF50' },
    { id: 'cashback', name: 'Cashback / Rewards', color: '#26A69A' },
    { id: 'refund', name: 'Refunds', color: '#0097A7' },
    { id: 'lottery', name: 'Lottery / Prize', color: '#FB8C00' },
    { id: 'scholarship', name: 'Scholarship', color: '#8E24AA' },
    { id: 'royalties', name: 'Royalties', color: '#3949AB' },
    { id: 'assets-selling', name: 'Assets Selling', color: '#43A047' },
    { id: 'crypto-income', name: 'Crypto Income', color: '#673AB7' },
    { id: 'other-income', name: 'Other Income', color: '#1DA84F' },
    { id: 'savings', name: 'Savings', color: '#009E73' },
];

const transactionOperation = {
    // Expense
    "funds-to-expense": "-",
    "receivables-to-expense": "-",
    "payables-to-expense": "+",

    // Income
    "funds-to-income": "+",
    "receivables-to-income": "+",
    "payables-to-income": "-",

    // Self (To)
    "funds-to-funds": "+",
    "funds-to-receivables": "+",
    "funds-to-payables": "+",

    "receivables-to-funds": "+",
    "receivables-to-receivables": "+",
    "receivables-to-payables": "+",

    "payables-to-funds": "-",
    "payables-to-receivables": "-",
    "payables-to-payables": "+",

    // Self (From)
    "funds-from-funds": "-",
    "funds-from-receivables": "-",
    "funds-from-payables": "-",

    "receivables-from-funds": "-",
    "receivables-from-receivables": "-",
    "receivables-from-payables": "-",

    "payables-from-funds": "+",
    "payables-from-receivables": "+",
    "payables-from-payables": "-",
}

const manageWallet = async ({ amount, id, transType, type, reverseOp }) => {
    const wallet = await Wallet.findById(id);
    const walletBalance = wallet?.balance ?? 0;
    const transactionOp = transactionOperation[`${wallet?.type}-${type}-${transType}`];
    if (transactionOp || reverseOp) {
        let updatedWalletBalance = wallet?.balance;

        if (reverseOp) updatedWalletBalance = reverseOp === '+' ? walletBalance - parseInt(amount) : walletBalance + parseInt(amount);
        else if (transactionOp) updatedWalletBalance = transactionOp === '-' ? walletBalance - parseInt(amount) : walletBalance + parseInt(amount);

        const updatedWallet = await Wallet.findByIdAndUpdate({ _id: id, }, {
            $set: { balance: updatedWalletBalance, }
        }, {
            new: true
        });
        return { ...(updatedWallet?._doc || {}), transactionOp: transactionOp || reverseOp };
    }
    return {}
}

const dueSokets = (io, from, to) => {
    io.to(`${from}-${to}`).emit('due-transaction-change', true);
    io.to(`${to}-${from}`).emit('due-transaction-change', true);
    io.to(`${from}-${to}`).emit('due-transaction-balance', true);
    io.to(`${to}-${from}`).emit('due-transaction-balance', true);
}

exports.createTransaction = async (req, res) => {
    const {
        type,
        expenseCategory,
        incomeCategory,
        desc,
        date,
        transactionId,
        amount,
        fromWallet,
        wallet,
        mode,
        splitDistribution,
        splitWith,
    } = req.body;

    const user = req?.data?._id;
    let transType = type;
    let fromWalletType;
    let toWalletType;

    try {
        if (transType === 'self') {
            toWalletType = await manageWallet({
                amount,
                id: wallet?._id,
                transType: fromWallet?.type,
                type: 'to',
            });
            if (fromWallet) {
                fromWalletType = await manageWallet({
                    amount,
                    id: fromWallet?._id,
                    transType: wallet?.type,
                    type: 'from',
                });
            }
        } else {
            toWalletType = await manageWallet({
                amount,
                id: wallet?._id,
                transType: transType,
                type: 'to',
            });
        }

        const data = new Transaction({
            mode,
            splitDistribution,
            type: transType,
            expenseCategory: expenseCategory,
            incomeCategory: incomeCategory,
            desc,
            date,
            transactionId,
            amount,
            user,
            fromWalletInfo: fromWalletType,
            fromWallet: fromWallet?._id,
            walletInfo: toWalletType,
            wallet: wallet?._id,
            splitWith,
        });

        const savedTransaction = await data.save();

        if (mode === 'split') {
            const currentUserSplit = splitWith?.find(info => info?._id === user) || {};
            const newSplits = currentUserSplit ? [{ ...currentUserSplit, completed: true, }] : [];
            const members = splitWith?.filter(info => info?._id !== user);
            if (members?.length > 0) {
                const requestBody = {
                    type: transType,
                    expenseCategory: expenseCategory,
                    incomeCategory: incomeCategory,
                    desc: desc,
                    date: date,
                    transaction: savedTransaction?._id,
                    requestFrom: user,
                    from: req?.data?.name,
                }
                for (let index = 0; index < members.length; index++) {
                    const element = members[index];
                    const requestId = await createTransactionRequest({ ...requestBody, amount: element?.amount, requestTo: element?._id, }, req?.io);
                    newSplits.push({ ...element, requestId });
                    dueSokets(req.io, user, element?._id);
                }
            }

            savedTransaction.splitWith = newSplits;
            savedTransaction.save();
        }

        req.io.to(user).emit('transaction-changes', savedTransaction);
        req.io.to(user).emit('balance-change', true);
        req.io.to(user).emit('wallet-update', true);
        if (type === 'expense') req.io.to(user).emit('expense-graph', true);
        if (type === 'income') req.io.to(user).emit('income-graph', true);
        res.status(200).json({ data: savedTransaction, message: 'Success', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while creating the transaction', status: false, message: 'Failed', });
    }
}

exports.modifyTransaction = async (req, res) => {
    const { id } = req.params;

    const {
        type,
        expenseCategory,
        incomeCategory,
        desc,
        date,
        transactionId,
        amount,
        fromWallet,
        wallet,
        mode,
        splitDistribution,
        splitWith,
    } = req.body;

    const user = req?.data?._id;
    let transType = type;
    let fromWalletType;
    let toWalletType;

    try {
        const oldTransaction = await Transaction.findById(id);

        if (!oldTransaction) return res.status(200).json({ data: {}, message: 'Transaction not found', status: false });

        const oldTransType = oldTransaction?.type;

        const oldWallet = oldTransaction?.walletInfo;
        const oldFromWallet = oldTransaction?.fromWalletInfo;

        if (oldTransType === 'self' && (!oldWallet?.transactionOp || !oldFromWallet?.transactionOp)) {
            return res.status(200).json({ data: oldTransaction, message: `You can't modify or delete this transaction.`, status: false });
        }

        if (!oldWallet?.transactionOp) {
            return res.status(200).json({ data: oldTransaction, message: `You can't modify or delete this transaction.`, status: false });
        }

        const oldAmount = oldTransaction?.amount;

        await manageWallet({
            amount: oldAmount,
            id: oldWallet?._id,
            reverseOp: oldWallet?.transactionOp,
        });

        if (oldFromWallet?.transactionOp && oldFromWallet?._id) {
            await manageWallet({
                amount: oldAmount,
                id: oldFromWallet?._id,
                reverseOp: oldFromWallet?.transactionOp,
            });
        }

        // New
        if (transType === 'self') {
            toWalletType = await manageWallet({
                amount,
                id: wallet?._id,
                transType: fromWallet?.type,
                type: 'to',
            });
            if (fromWallet) {
                fromWalletType = await manageWallet({
                    amount,
                    id: fromWallet?._id,
                    transType: wallet?.type,
                    type: 'from',
                });
            }
        } else {
            toWalletType = await manageWallet({
                amount,
                id: wallet?._id,
                transType: transType,
                type: 'to',
            });
        }

        if (oldTransaction?.mode === 'split') {
            const members = oldTransaction?.splitWith;
            if (members?.length > 0) {
                for (let index = 0; index < members.length; index++) {
                    const element = members[index];
                    if (element?.requestId) {
                        await removeTransactionRequest({ id: element?.requestId, user: element?._id }, req?.io);
                        dueSokets(req.io, user, element?._id);
                    }
                }
            }
        }

        const updatedTransaction = await Transaction.findOneAndUpdate(
            { _id: id },
            {
                $set: {
                    type: transType,
                    expenseCategory: expenseCategory || '',
                    incomeCategory: incomeCategory || '',
                    desc,
                    mode,
                    splitDistribution,
                    splitWith,
                    date,
                    transactionId,
                    amount,
                    user,
                    fromWalletInfo: fromWalletType,
                    fromWallet: fromWallet?._id,
                    walletInfo: toWalletType,
                    wallet: wallet?._id,
                }
            },
            { new: true }
        )

        if (mode === 'split') {
            const currentUserSplit = splitWith?.find(info => info?._id === user) || {};
            const newSplits = currentUserSplit ? [{ ...currentUserSplit, completed: true, }] : [];
            const members = splitWith?.filter(info => info?._id !== user);
            if (members?.length > 0) {
                const requestBody = {
                    type: transType,
                    expenseCategory: expenseCategory,
                    incomeCategory: incomeCategory,
                    desc: desc,
                    date: date,
                    transaction: updatedTransaction?._id,
                    requestFrom: user,
                    from: req?.data?.name,
                }
                for (let index = 0; index < members.length; index++) {
                    const element = members[index];
                    const requestId = await createTransactionRequest({ ...requestBody, amount: element?.amount, requestTo: element?._id, }, req?.io);
                    newSplits.push({ ...element, requestId });
                    dueSokets(req.io, user, element?._id);
                }
            }
            updatedTransaction.splitWith = newSplits;
            updatedTransaction.save();
        }

        req.io.to(user).emit('transaction-changes', updatedTransaction);
        req.io.to(user).emit('balance-change', true);
        req.io.to(user).emit('wallet-update', true);
        if (type === 'expense') req.io.to(user).emit('expense-graph', true);
        if (type === 'income') req.io.to(user).emit('income-graph', true);
        res.status(200).json({ data: updatedTransaction, message: 'Your transaction has been modified.', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while modifying the transaction', status: false, message: 'Failed', });
    }
}

exports.removeTransaction = async (req, res) => {
    const { id } = req.params;
    const user = req?.data?._id;

    try {
        const transaction = await Transaction.findById(id);

        if (!transaction) return res.status(200).json({ data: {}, message: `Transaction not found.`, status: false });

        let transType = transaction.type;

        const wallet = transaction?.walletInfo;
        const fromWallet = transaction?.fromWalletInfo;

        if (transType === 'self' && (!wallet?.transactionOp || !fromWallet?.transactionOp)) {
            return res.status(200).json({ data: transaction, message: `You can't modify or delete this transaction.`, status: false });
        }

        if (!wallet?.transactionOp) {
            return res.status(200).json({ data: transaction, message: `You can't modify or delete this transaction.`, status: false });
        }

        const amount = transaction?.amount;

        await manageWallet({
            amount: amount,
            id: wallet?._id,
            reverseOp: wallet?.transactionOp,
            type: 'to',
        });

        if (fromWallet?.transactionOp && fromWallet?._id) {
            await manageWallet({
                amount: amount,
                id: fromWallet?._id,
                reverseOp: fromWallet?.transactionOp,
                type: 'from',
            });
        }

        if (transaction?.mode === 'split') {
            const members = transaction?.splitWith;
            if (members?.length > 0) {
                for (let index = 0; index < members.length; index++) {
                    const element = members[index];
                    if (element?.requestId) {
                        await removeTransactionRequest({ id: element?.requestId, user: element?._id }, req?.io);
                        dueSokets(req.io, user, element?._id);
                    }
                }
            }
        }

        await Transaction.deleteOne({ _id: id });

        req.io.to(user).emit('transaction-changes', transaction);
        req.io.to(user).emit('balance-change', true);
        req.io.to(user).emit('wallet-update', true);
        res.status(200).json({ data: transaction, message: 'Your transaction has been removed.', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while removing the transaction', status: false, message: 'Failed', });
    }
}

exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ createdAt: -1 });
        res.status(200).json({ data: transactions, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the transactions', status: false, message: 'Failed', });
    }
}

exports.getTransactionById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req?.data?._id;
        const transaction = await Transaction.findOne({ _id: id, user: user });
        res.status(200).json({ data: transaction, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the transaction', status: false, message: 'Failed', });
    }
}

exports.getAllTransactionsByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;

        // Get pagination parameters from query (default: page=1, limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Fetch transactions with pagination
        const transactions = await Transaction.find({ user: id })
            .sort({ date: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await Transaction.countDocuments({ user: id });
        const totalPages = Math.ceil(totalTransactions / limit);

        res.status(200).json({
            data: transactions,
            pagination: {
                total: totalTransactions,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            message: 'Success',
            status: true
        });
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while fetching the transactions',
            status: false,
            message: 'Failed',
        });
    }
};

exports.getAllTransactionsForFriendByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { friendId } = req?.params;

        // Get pagination parameters from query (default: page=1, limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const query = { $and: [{ $or: [{ user: id }, { user: friendId }] }, { "splitWith._id": id }, { "splitWith._id": friendId }] }

        // Fetch transactions with pagination
        const transactions = await Transaction.find(query)
            .sort({ date: -1, createdAt: -1 })
            .populate('user', 'name')
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await Transaction.countDocuments(query);
        const totalPages = Math.ceil(totalTransactions / limit);

        res.status(200).json({
            data: transactions,
            pagination: {
                total: totalTransactions,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            message: 'Success',
            status: true
        });
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while fetching the transactions',
            status: false,
            message: 'Failed',
        });
    }
};

exports.searchTransactionsByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { keyword } = req.body;

        const searchText = keyword?.toString()?.trim()?.toLowerCase();

        if (searchText === '') return res.status(200).json({
            message: `Search keyword can't be empty spaces.`,
            status: false
        });

        // Pagination parameters (default page=1, limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // ✅ Map of month names
        const monthMap = {
            jan: 'january',
            feb: 'february',
            mar: 'march',
            apr: 'april',
            may: 'may',
            jun: 'june',
            jul: 'july',
            aug: 'august',
            sep: 'september',
            sept: 'september',
            oct: 'october',
            nov: 'november',
            dec: 'december',
        };

        const expenseCategory = searchText !== '' ? EXPENSE_CATEGORIES?.find(expense => expense?.name?.toLowerCase()?.includes(searchText))?.id || '' : '';
        const incomeCategory = searchText !== '' ? INCOME_CATEGORIES?.find(income => income?.name?.toLowerCase()?.includes(searchText))?.id || '' : '';

        // Build search conditions
        const conditions = [
            { desc: { $regex: searchText, $options: 'i' } },
            { date: { $regex: searchText, $options: 'i' } },
            { type: { $regex: searchText, $options: 'i' } },
            { transactionId: { $regex: searchText, $options: 'i' } },
            { expenseCategory: { $regex: searchText, $options: 'i' } },
            { incomeCategory: { $regex: searchText, $options: 'i' } },
            { 'walletInfo.name': { $regex: searchText, $options: 'i' } },
            { 'fromWalletInfo.name': { $regex: searchText, $options: 'i' } },
        ];

        if (expenseCategory && expenseCategory?.trim() !== '') { conditions.push({ expenseCategory: expenseCategory },) }
        if (incomeCategory && incomeCategory?.trim() !== '') { conditions.push({ incomeCategory: incomeCategory },) }
        if (searchText?.toString()?.trim()?.toLowerCase() === 'split') { conditions.push({ mode: searchText?.toLowerCase() },) }

        if (!isNaN(searchText)) conditions.push({ amount: +searchText });

        const parsedDate = moment(keyword, [
            'D MMM YYYY',
            'DD MMM YYYY',
            'D MMMM YYYY',
            'MMM D YYYY',
            'MMM DD YYYY',
            'MMMM D YYYY',
            'D MMM YY',
            'DD MMM YY',
            'D MMMM YY',
            'MMM D YY',
            'MMM DD YY',
            'MMMM D YY',
            'YYYY-MM-DD',
        ], true);

        if (parsedDate?.isValid()) {
            const exactDate = parsedDate.format('YYYY-MM-DD');
            conditions.push({ date: exactDate });
        } else {
            const monthEntry = Object.entries(monthMap).find(([short, full]) => searchText?.includes(short) || searchText?.includes(full));
            if (monthEntry) {
                const [_, fullName] = monthEntry;

                // Extract year if provided (e.g., "Oct 2024")
                const yearMatch = keyword.match(/\b(19|20)\d{2}\b/);
                const year = yearMatch ? parseInt(yearMatch[0]) : moment().year();

                // Start and end of the detected month
                const startOfMonth = moment(`${year}-${fullName}`, 'YYYY-MMMM').startOf('month');
                const endOfMonth = moment(`${year}-${fullName}`, 'YYYY-MMMM').endOf('month');

                // Add date range condition
                conditions.push({
                    date: {
                        $gte: startOfMonth.format('YYYY-MM-DD'),
                        $lte: endOfMonth.format('YYYY-MM-DD'),
                    },
                });
            }
        }

        // Get filtered transactions with pagination
        const transactions = await Transaction.find({
            user: id,
            $or: conditions,
        })
            .sort({ date: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await Transaction.countDocuments({
            user: id,
            $or: conditions,
        });

        const totalPages = Math.ceil(totalTransactions / limit);

        res.status(200).json({
            data: transactions,
            size: transactions.length, // ✅ size of returned data
            pagination: {
                total: totalTransactions,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            message: 'Success',
            status: true
        });
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while fetching the transactions',
            status: false,
            message: 'Failed',
        });
    }
};

exports.transactionsBetweenDatesByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { startDate, endDate } = req.body;

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        if (!startDate || !endDate) {
            return res.status(200).json({
                status: false,
                message: 'Both startDate and endDate are required',
            });
        }

        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
            return res.status(200).json({
                status: false,
                message: 'Dates must be in YYYY-MM-DD format',
            });
        }

        const transactions = await Transaction.find({
            user: id,
            date: { $gte: startDate, $lte: endDate },
        })
            .sort({ date: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalTransactions = await Transaction.countDocuments({
            user: id,
            date: { $gte: startDate, $lte: endDate },
        });

        const totalPages = Math.ceil(totalTransactions / limit);

        res.status(200).json({
            data: transactions,
            pagination: {
                total: totalTransactions,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
            message: 'Success',
            status: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while fetching transactions between dates by users',
            status: false,
            message: 'Failed',
        });
    }
};

const getDateRangeLabels = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Calculate difference in days
    const diffInMs = end - start;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();

    const labels = [];

    // ✅ Case 1: 7 days or less → weekday labels
    if (diffInDays < 7) {
        const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        // Start from (endDate - 6 days) if needed
        let current = new Date(end);
        current.setDate(end.getDate() - diffInDays);

        while (current <= end) {
            labels.push({
                display: weekdays[current.getDay()],
                compare: moment(current).format('YYYY-MM-DD'),
            });
            current.setDate(current.getDate() + 1);
        }

        return { labels, group: 'day', };
    }

    // ✅ Case 2: Same month → day numbers from 1..endDay
    else if (sameMonth) {
        const totalDays = diffInDays + 1;

        for (let i = 0; i < totalDays; i++) {
            const day = new Date(start);
            day.setDate(start.getDate() + i);
            labels.push({
                display: moment(day).format('DD MMM'),
                compare: moment(day).format('YYYY-MM-DD'),
            });
        }

        return { labels, group: 'day', };
    }

    // ✅ Case 3: < 28 days → numeric day labels (1–28)
    else if (diffInDays < 28) {
        const totalDays = diffInDays + 1;

        for (let i = 0; i < totalDays; i++) {
            const day = new Date(start);
            day.setDate(start.getDate() + i);
            labels.push({
                display: moment(day).format('DD MMM'),
                compare: moment(day).format('YYYY-MM-DD'),
            });
        }

        return { labels, group: 'day', };
    }

    // ✅ Case 4: >= 28 days → month labels
    else {
        let current = new Date(start);

        // Iterate through months until endDate
        while (
            current.getFullYear() < end.getFullYear() ||
            (current.getFullYear() === end.getFullYear() && current.getMonth() <= end.getMonth())
        ) {
            labels.push({
                display: moment(current).format('MMM YYYY'),
                compare: moment(current).format('YYYY-MM'),
            });
            current.setMonth(current.getMonth() + 1);
        }

        return { labels, group: 'month' };
    }
}

exports.transactionsGraphBetweenDatesByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { startDate, endDate } = req.body;

        if (!startDate || !endDate) {
            return res.status(200).json({
                status: false,
                message: 'Both startDate and endDate are required',
            });
        }

        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
            return res.status(200).json({
                status: false,
                message: 'Dates must be in YYYY-MM-DD format',
            });
        }

        const { labels, group } = getDateRangeLabels(startDate, endDate);

        const groupFormat = group === 'day' ? { $dateToString: { format: "%Y-%m-%d", date: { $toDate: "$date" } } } : { $dateToString: { format: "%Y-%m", date: { $toDate: "$date" } } };

        const aggregated = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(id),
                    date: { $gte: startDate, $lte: endDate },
                },
            },
            {
                $group: {
                    _id: groupFormat,
                    income: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
                        },
                    },
                    expense: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
                        },
                    },
                },
            },
            { $sort: { _id: 1 } },
            {
                $project: {
                    _id: 0,
                    label: "$_id",
                    income: 1,
                    expense: 1,
                },
            },
        ]);

        const chartData = labels.map((label) => {
            const found = aggregated.find((a) => a.label === label?.compare);
            return {
                [group]: label?.display,
                income: found ? found.income : 0,
                expense: found ? found.expense : 0,
            };
        });

        const balances = await balanceCalculation(id, { startDate, endDate });

        const response = {
            data: chartData.reverse(),
            total: balances,
            axis: { x: group, y: ['income', 'expense'] },
            indicators: [
                { title: 'Income', color: 'rgba(175,233,58,1)' },
                { title: 'Expense', color: 'rgba(241,80,78,1)' },
            ],
        };

        res.status(200).json({
            data: response,
            message: 'Success',
            status: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while fetching transactions between dates by users',
            status: false,
            message: 'Failed',
        });
    }
};

exports.transactionsByMonth = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { month } = req.body;

        if (!month) {
            return res.status(200).json({
                status: false,
                message: 'Month is required',
            });
        }

        const monthRegex = /^\d{4}-\d{2}$/;

        if (!monthRegex?.test(month)) {
            return res.status(200).json({
                status: false,
                message: 'Month must be in YYYY-MM format',
            });
        }

        const [y, m] = month.split('-').map(Number);

        const startDate = new Date(Date.UTC(y, m - 2, 1, 0, 0, 0, 0));
        const endDate = new Date(Date.UTC(y, m + 1, 1, 0, 0, 0, 0));

        const matchExpr = {
            user: new mongoose.Types.ObjectId(id),
            $expr: {
                $and: [
                    { $gte: [{ $toDate: "$date" }, startDate] },
                    { $lt: [{ $toDate: "$date" }, endDate] },
                ],
            },
        };

        const groupFormat = { $dateToString: { format: "%Y-%m-%d", date: { $toDate: "$date" } } };

        const aggregated = await Transaction.aggregate([
            { $match: matchExpr },
            {
                $group: {
                    _id: groupFormat,
                    income: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
                        },
                    },
                    expense: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
                        },
                    },
                },
            },
            { $sort: { _id: 1 } },
            {
                $project: {
                    _id: 0,
                    date: "$_id",
                    income: 1,
                    expense: 1,
                },
            },
        ]);

        res.status(200).json({
            data: aggregated,
            message: 'Success',
            status: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while fetching transaction calender by users',
            status: false,
            message: 'Failed',
        });
    }
};

exports.expenseGraphBetweenDatesByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { startDate, endDate } = req.body;

        // if (!startDate || !endDate) {
        //     return res.status(200).json({
        //         status: false,
        //         message: 'Both startDate and endDate are required',
        //     });
        // }

        // const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        // if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
        //     return res.status(200).json({
        //         status: false,
        //         message: 'Dates must be in YYYY-MM-DD format',
        //     });
        // }

        const aggregated = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(id),
                    type: 'expense',
                    // date: { $gte: startDate, $lte: endDate },
                },
            },
            {
                $group: {
                    _id: "$expenseCategory",
                    expense: { $sum: "$amount" },
                },
            },
            {
                $group: {
                    _id: null,
                    categories: { $push: "$$ROOT" },
                    totalExpense: { $sum: "$expense" },
                },
            },
            { $unwind: "$categories" },
            {
                $project: {
                    _id: 0,
                    label: "$categories._id",
                    expense: "$categories.expense",
                    percentage: {
                        $round: [
                            { $multiply: [{ $divide: ["$categories.expense", "$totalExpense"] }, 100] },
                            2
                        ]
                    }
                },
            },
            { $sort: { percentage: -1, label: 1, } },
        ]);

        const response = aggregated.map(expense => {
            const category = EXPENSE_CATEGORIES?.find(data => data?.id === expense?.label);
            return { ...expense, label: category?.name, color: category?.color, id: expense?.label, amount: expense?.expense, };
        });

        res.status(200).json({
            data: response,
            message: 'Success',
            status: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while fetching expenses between dates by users',
            status: false,
            message: 'Failed',
        });
    }
};

exports.incomeGraphBetweenDatesByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { startDate, endDate } = req.body;

        // if (!startDate || !endDate) {
        //     return res.status(200).json({
        //         status: false,
        //         message: 'Both startDate and endDate are required',
        //     });
        // }

        // const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        // if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
        //     return res.status(200).json({
        //         status: false,
        //         message: 'Dates must be in YYYY-MM-DD format',
        //     });
        // }

        const aggregated = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(id),
                    type: 'income',
                    // date: { $gte: startDate, $lte: endDate },
                },
            },
            {
                $group: {
                    _id: "$incomeCategory",
                    income: { $sum: "$amount" },
                },
            },
            {
                $group: {
                    _id: null,
                    categories: { $push: "$$ROOT" },
                    totalIncome: { $sum: "$income" },
                },
            },
            { $unwind: "$categories" },
            {
                $project: {
                    _id: 0,
                    label: "$categories._id",
                    income: "$categories.income",
                    percentage: {
                        $round: [
                            { $multiply: [{ $divide: ["$categories.income", "$totalIncome"] }, 100] },
                            2
                        ]
                    }
                },
            },
            { $sort: { percentage: -1, label: 1, } },
        ]);

        const response = aggregated.map(income => {
            const category = INCOME_CATEGORIES?.find(data => data?.id === income?.label);
            return { ...income, label: category?.name, color: category?.color, id: income?.label, amount: income?.income, };
        });

        res.status(200).json({
            data: response,
            message: 'Success',
            status: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while fetching income between dates by users',
            status: false,
            message: 'Failed',
        });
    }
};

exports.walletTransactionsByUsers = async (req, res) => {
    try {
        const user = req?.data?._id;
        const { id } = req.params;

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const conditions = [
            { wallet: id },
            { fromWallet: id },
        ];

        const transactions = await Transaction
            .find({
                user: user,
                $or: conditions,
            })
            .sort({ date: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalTransactions = await Transaction.countDocuments({
            user: user,
            $or: conditions,
        });

        const totalPages = Math.ceil(totalTransactions / limit);

        res.status(200).json({
            data: transactions,
            size: transactions.length,
            pagination: {
                total: totalTransactions,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            message: 'Success',
            status: true
        });
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while fetching the transactions',
            status: false,
            message: 'Failed',
        });
    }
};

exports.createSettlementTransaction = async (req, res) => {
    const {
        type,
        expenseCategory,
        incomeCategory,
        desc,
        date,
        transactionId,
        amount,
        wallet,
        requestFor,
        mode,
        requestFrom,
        splitTransactionId,
    } = req.body;

    const user = req?.data?._id;

    try {
        const toWalletType = await manageWallet({
            amount,
            id: wallet?._id,
            transType: type,
            type: 'to',
        });

        const data = new Transaction({
            type: type,
            expenseCategory: expenseCategory,
            incomeCategory: incomeCategory,
            desc,
            date,
            transactionId,
            amount,
            user,
            walletInfo: toWalletType,
            wallet: wallet?._id,
        });

        const savedTransaction = await data.save();

        await completeTransactionRequest({ id: requestFor, user: user }, req?.io);

        if (mode === 'initial-request') {
            if (splitTransactionId) {
                const oldTransaction = await Transaction.findOne({ _id: splitTransactionId });
                const splitWith = oldTransaction?.splitWith;
                if (Array.isArray(splitWith)) {
                    const newSplits = splitWith?.map(info => info?._id == user ? ({ ...info?._doc, completed: true }) : info);
                    oldTransaction.splitWith = newSplits;
                    await oldTransaction.save();
                }
            }

            if (requestFrom?._id) {
                const requestBody = {
                    type: type === 'expense' ? 'income' : 'expense',
                    expenseCategory: 'split',
                    incomeCategory: 'split',
                    desc: desc,
                    date: date,
                    transaction: splitTransactionId,
                    requestFrom: user,
                    from: req?.data?.name,
                    mode: 'settlement-request',
                    settlementFor: requestFor,
                    amount: amount,
                    requestTo: requestFrom?._id,
                }
                await createTransactionRequest(requestBody, req?.io);
            }
        }

        req.io.to(user).emit('transaction-changes', savedTransaction);
        req.io.to(requestFrom?._id).emit('transaction-changes', true); // For Remote User
        req.io.to(user).emit('balance-change', true);
        req.io.to(user).emit('wallet-update', true);

        if (type === 'expense') req.io.to(user).emit('expense-graph', true);
        if (type === 'income') req.io.to(user).emit('income-graph', true);

        dueSokets(req.io, user, requestFrom?._id);

        res.status(200).json({ data: savedTransaction, message: 'Success', status: true });
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while creating the transaction', status: false, message: 'Failed', });
    }
}