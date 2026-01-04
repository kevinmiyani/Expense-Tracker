import { SET_TRANSACTION_REQUESTS, REMOVE_TRANSACTION_REQUESTS } from "../constants";

const initialState = {};

export const TransactionRequestsReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_TRANSACTION_REQUESTS:
            return action.data;
        case REMOVE_TRANSACTION_REQUESTS:
            return {};
        default:
            return state;
    }
}