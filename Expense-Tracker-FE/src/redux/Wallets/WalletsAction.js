import { SET_WALLETS, REMOVE_WALLETS } from "../constants"

export const setWalletsInRedux = (data) => {
    return {
        type: SET_WALLETS,
        data: data,
    }
}

export const removeWalletsFromRedux = () => {
    return {
        type: REMOVE_WALLETS,
        data: {},
    }
}