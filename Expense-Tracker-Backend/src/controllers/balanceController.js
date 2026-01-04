const mongoose = require('mongoose');
const Wallet = require('../models/wallets');
const Transaction = require('../models/transactions');
const TransactionRequest = require('../models/transaction-requests');
const moment = require('moment')

exports.balanceCalculation = async (id, dates) => {
    const userId = new mongoose.Types.ObjectId(id);

    const balances = {
        totalBalance: 0,
        totalFunds: 0,
        totalReceivables: 0,
        totalPayables: 0,
        totalExpense: 0,
        totalIncome: 0,
        totalSelf: 0,
    }

    const walletRes = await Wallet.aggregate([
        {
            $match: { user: userId, active: true }
        },
        {
            $group: {
                _id: "$type",
                total: { $sum: "$balance" }
            }
        }
    ]);

    const query = { user: userId, }

    if (dates?.startDate && dates?.endDate) query['date'] = { $gte: dates?.startDate, $lte: dates?.endDate };

    const transactionRes = await Transaction.aggregate([
        {
            $match: query,
        },
        {
            $group: {
                _id: "$type",
                total: { $sum: "$amount" }
            }
        }
    ]);

    walletRes.map((data) => {
        switch (data?._id) {
            case 'funds':
                balances['totalFunds'] = data?.total ?? 0;
                break;
            case 'receivables':
                balances['totalReceivables'] = data?.total ?? 0;
                break;
            case 'payables':
                balances['totalPayables'] = data?.total ?? 0;
                break;
            default:
                break;
        }
    })

    transactionRes.map((data) => {
        switch (data?._id) {
            case 'expense':
                balances['totalExpense'] = data?.total ?? 0;
                break;
            case 'income':
                balances['totalIncome'] = data?.total ?? 0;
                break;
            case 'self':
                balances['totalSelf'] = data?.total ?? 0;
                break;
            default:
                break;
        }
    })

    balances['totalBalance'] = balances['totalFunds'] + balances['totalReceivables'] - balances['totalPayables'];

    return balances;
}

exports.getBalanceByUsers = async (req, res) => {
    try {
        const id = req?.data?._id;

        const balances = await this.balanceCalculation(id);

        const groupFormat = { $dateToString: { format: "%Y-%m", date: { $toDate: "$date" } } };

        // const monthlyBalance = await Transaction.aggregate([
        //     {
        //         $match: {
        //             user: new mongoose.Types.ObjectId(id),
        //         },
        //     },
        //     {
        //         $group: {
        //             _id: groupFormat,
        //             income: {
        //                 $sum: {
        //                     $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
        //                 },
        //             },
        //             expense: {
        //                 $sum: {
        //                     $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
        //                 },
        //             },
        //         },
        //     },
        //     { $sort: { _id: -1 } },
        //     {
        //         $project: {
        //             _id: 0,
        //             month: "$_id",
        //             income: 1,
        //             expense: 1,
        //             totalBalance: { $subtract: ["$income", "$expense"] },
        //         },
        //     },
        // ]);

        const lastDate = moment(new Date()).subtract(11, 'months').format('YYYY-MM-DD');

        const monthlyBalance = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(id),
                    date: { $gte: lastDate },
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
            {
                $project: {
                    _id: 0,
                    month: "$_id",
                    income: 1,
                    expense: 1,
                    balance: { $subtract: ["$income", "$expense"] },
                    totalIncome: "$income",
                    totalExpense: "$expense",
                    totalBalance: { $subtract: ["$income", "$expense"] },
                },
            },
            // { $sort: { month: 1 } },
            // {
            //     $setWindowFields: {
            //         sortBy: { month: 1 },
            //         output: {
            //             totalIncome: {
            //                 $sum: "$income",
            //                 window: { documents: ["unbounded", "current"] },
            //             },
            //             totalExpense: {
            //                 $sum: "$expense",
            //                 window: { documents: ["unbounded", "current"] },
            //             },
            //             totalBalance: {
            //                 $sum: "$balance",
            //                 window: { documents: ["unbounded", "current"] },
            //             },
            //         },
            //     },
            // },
            { $sort: { month: -1 } },
        ]);

        res.status(200).json({ data: { ...balances, monthlyBalance }, message: 'Success', status: true })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'An error occurred while fetching the transactions', status: false, message: 'Failed', });
    }
}

exports.getDueBalanceByUser = async (req, res) => {
    try {
        const id = req?.data?._id;
        const { friendId } = req?.params;

        const requestFromQuery = {
            requestFrom: new mongoose.Types.ObjectId(id),
            requestTo: new mongoose.Types.ObjectId(friendId),
            completed: false,
            mode: `initial-request`,
        };

        const requestToQuery = {
            requestFrom: new mongoose.Types.ObjectId(friendId),
            requestTo: new mongoose.Types.ObjectId(id),
            completed: false,
            // mode: `initial-request`,
        };

        const requestFromData = await TransactionRequest.aggregate([
            {
                $match: requestFromQuery,
            },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        const requestToData = await TransactionRequest.aggregate([
            {
                $match: requestToQuery,
            },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        const formatData = (arr) => {
            const formatted = { income: 0, expense: 0 };
            arr.forEach(item => {
                formatted[item._id] = item.total;
            });
            return formatted;
        };

        const finalData = {
            requestFromData: formatData(requestFromData),
            requestToData: formatData(requestToData)
        };

        const amount = finalData?.requestToData?.income + finalData?.requestFromData?.expense - finalData?.requestToData?.expense - finalData?.requestFromData?.income;

        const data = {
            amount,
            payables: amount > 0 ? 0 : Math?.abs(amount),
            receivables: amount > 0 ? Math?.abs(amount) : 0,
        };

        res.status(200).json({ data: data, message: 'Success', status: true })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'An error occurred while fetching due balance by user', status: false, message: 'Failed', });
    }
}