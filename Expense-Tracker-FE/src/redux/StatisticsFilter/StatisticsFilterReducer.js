import { REMOVE_STATISTICS_FILTER, SET_STATISTICS_FILTER } from "../constants";

const initialState = {};

export const StatisticsFilterReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_STATISTICS_FILTER:
            return action.data;
        case REMOVE_STATISTICS_FILTER:
            return {};
        default:
            return state;
    }
}