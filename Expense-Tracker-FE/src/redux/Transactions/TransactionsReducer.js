import { SET_TRANSACTIONS, REMOVE_TRANSACTIONS } from "../constants";

const initialState = {};

export const TransactionsReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_TRANSACTIONS:
            return action.data;
        case REMOVE_TRANSACTIONS:
            return {};
        default:
            return state;
    }
}