import { REMOVE_INCOMES_GRAPH_DATA, SET_INCOMES_GRAPH_DATA, } from "../constants";

const initialState = {};

export const IncomesGraphReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_INCOMES_GRAPH_DATA:
            return action.data;
        case REMOVE_INCOMES_GRAPH_DATA:
            return {};
        default:
            return state;
    }
}