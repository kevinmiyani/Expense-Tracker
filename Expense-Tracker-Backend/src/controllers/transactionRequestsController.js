const moment = require('moment');
const TransactionRequest = require('../models/transaction-requests');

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

exports.createTransactionRequest = async (data, io) => {
    const {
        type,
        expenseCategory,
        incomeCategory,
        desc,
        date,
        transaction,
        requestFrom,
        requestTo,
        amount,
        from,
        mode,
        settlementFor,
    } = data;

    try {
        const data = new TransactionRequest({
            type,
            expenseCategory,
            incomeCategory,
            desc,
            date,
            transaction,
            requestFrom,
            requestTo,
            amount,
            from,
            mode,
            settlementFor,
        });

        const savedTransactionRequest = await data.save();
        if (io) io.to(requestTo?.toString()).emit('transaction-request-changes', savedTransactionRequest);
        return savedTransactionRequest?._id;
    } catch (error) {
        return 'An error occurred while creating the transaction request';
    }
}

exports.removeTransactionRequest = async (data, io) => {
    const { id, user } = data;
    try {
        await TransactionRequest.deleteOne({ _id: id });
        if (io) io.to(user?.toString()).emit('transaction-request-changes', true);
    } catch (error) {
        console.log({ error: 'An error occurred while removing the transaction request', status: false, message: 'Failed', });
    }
}

exports.completeTransactionRequest = async (data, io) => {
    const { id, user } = data;
    try {
        await TransactionRequest.updateOne({ _id: id }, { completed: true });
        if (io) io.to(user?.toString()).emit('transaction-request-changes', true);
    } catch (error) {
        console.log({ error: 'An error occurred while completing the transaction request', status: false, message: 'Failed', });
    }
}

exports.getAllTransactionRequests = async (req, res) => {
    try {
        const transactionRequests = await TransactionRequest.find().sort({ createdAt: -1 });
        res.status(200).json({ data: transactionRequests, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the transaction requests', status: false, message: 'Failed', });
    }
}

exports.getTransactionRequestById = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await TransactionRequest.findById(id)
            .populate('requestTo', 'name image email uniqueId active')
            .populate('requestFrom', 'name image email uniqueId active')
            .populate('transaction', 'splitWith');

        res.status(200).json({ data: transaction, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the transaction request', status: false, message: 'Failed', });
    }
}

exports.getAllTransactionRequestsByUser = async (req, res) => {
    try {
        const id = req?.data?._id;

        // Get pagination parameters from query (default: page=1, limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Fetch transactions with pagination
        const transactions = await TransactionRequest.find({ requestTo: id, completed: false, })
            .sort({ date: -1, createdAt: -1 })
            .populate('requestFrom', 'name image email uniqueId active')
            .populate('transaction', 'splitWith')
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await TransactionRequest.countDocuments({ requestTo: id, completed: false, });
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
            error: 'An error occurred while fetching the transaction requests',
            status: false,
            message: 'Failed',
        });
    }
};

exports.getAllTransactionRequestsForFriendByUser = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { friendId } = req?.params;

        // Get pagination parameters from query (default: page=1, limit=10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Fetch transactions with pagination
        const transactions = await TransactionRequest.find({ $or: [{ requestTo: id, requestFrom: friendId }, { requestTo: friendId, requestFrom: id }], completed: false, })
            .sort({ date: -1, createdAt: -1 })
            .populate('requestFrom', 'name image email uniqueId active')
            .populate('transaction', 'splitWith')
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await TransactionRequest.countDocuments({ $or: [{ requestTo: id, requestTo: friendId, }], completed: false, });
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
            error: 'An error occurred while fetching the transaction requests',
            status: false,
            message: 'Failed',
        });
    }
};

exports.searchTransactionRequestsByUser = async (req, res) => {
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
            { from: { $regex: searchText, $options: 'i' } },
            { expenseCategory: { $regex: searchText, $options: 'i' } },
            { incomeCategory: { $regex: searchText, $options: 'i' } },
        ];

        if (expenseCategory && expenseCategory?.trim() !== '') { conditions.push({ expenseCategory: expenseCategory },) }
        if (incomeCategory && incomeCategory?.trim() !== '') { conditions.push({ incomeCategory: incomeCategory },) }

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
        const transactions = await TransactionRequest.find({
            requestTo: id,
            completed: false,
            $or: conditions,
        })
            .sort({ date: -1, createdAt: -1 })
            .populate('requestFrom', 'name image email uniqueId active')
            .populate('transaction', 'splitWith')
            .skip(skip)
            .limit(limit);

        // Get total count for pagination metadata
        const totalTransactions = await TransactionRequest.countDocuments({
            requestTo: id,
            completed: false,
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
            error: 'An error occurred while fetching the transaction requests',
            status: false,
            message: 'Failed',
        });
    }
};