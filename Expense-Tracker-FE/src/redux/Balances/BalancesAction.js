import { SET_BALANCES, REMOVE_BALANCES } from "../constants"

export const setBalancesInRedux = (data) => {
    return {
        type: SET_BALANCES,
        data: data,
    }
}

export const removeBalancesFromRedux = () => {
    return {
        type: REMOVE_BALANCES,
        data: {},
    }
}