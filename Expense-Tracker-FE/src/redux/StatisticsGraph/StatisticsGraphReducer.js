import { REMOVE_STATISTICS_GRAPH_DATA, SET_STATISTICS_GRAPH_DATA } from "../constants";

const initialState = {};

export const StatisticsGraphReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_STATISTICS_GRAPH_DATA:
            return action.data;
        case REMOVE_STATISTICS_GRAPH_DATA:
            return {};
        default:
            return state;
    }
}