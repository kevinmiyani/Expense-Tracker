import { SET_WALLETS, REMOVE_WALLETS } from "../constants";

const initialState = {};

export const WalletsReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_WALLETS:
            return action.data;
        case REMOVE_WALLETS:
            return {};
        default:
            return state;
    }
}