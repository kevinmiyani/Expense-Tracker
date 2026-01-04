import { REMOVE_STATISTICS_TRANSACTIONS, SET_STATISTICS_TRANSACTIONS } from "../constants";

const initialState = {};

export const StatisticsTransactionsReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_STATISTICS_TRANSACTIONS:
            return action.data;
        case REMOVE_STATISTICS_TRANSACTIONS:
            return {};
        default:
            return state;
    }
}