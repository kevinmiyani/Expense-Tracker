import { SET_TRANSACTIONS, REMOVE_TRANSACTIONS } from "../constants"

export const setTransactionsInRedux = (data) => {
    return {
        type: SET_TRANSACTIONS,
        data: data,
    }
}

export const removeTransactionsFromRedux = () => {
    return {
        type: REMOVE_TRANSACTIONS,
        data: {},
    }
}