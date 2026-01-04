import { SET_BALANCES, REMOVE_BALANCES } from "../constants";

const initialState = {};

export const BalancesReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_BALANCES:
            return action.data;
        case REMOVE_BALANCES:
            return {};
        default:
            return state;
    }
}