import { REMOVE_STATISTICS_TRANSACTIONS, SET_STATISTICS_TRANSACTIONS } from "../constants"

export const setStatisticsTransactionsInRedux = (data) => {
    return {
        type: SET_STATISTICS_TRANSACTIONS,
        data: data,
    }
}

export const removeStatisticsTransactionsFromRedux = () => {
    return {
        type: REMOVE_STATISTICS_TRANSACTIONS,
        data: {},
    }
}