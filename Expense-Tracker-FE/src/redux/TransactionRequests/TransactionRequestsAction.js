import { SET_TRANSACTION_REQUESTS, REMOVE_TRANSACTION_REQUESTS } from "../constants"

export const setTransactionRequestsInRedux = (data) => {
    return {
        type: SET_TRANSACTION_REQUESTS,
        data: data,
    }
}

export const removeTransactionRequestsFromRedux = () => {
    return {
        type: REMOVE_TRANSACTION_REQUESTS,
        data: {},
    }
}