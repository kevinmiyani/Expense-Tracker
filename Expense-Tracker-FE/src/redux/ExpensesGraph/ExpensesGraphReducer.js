import { REMOVE_EXPENSES_GRAPH_DATA, SET_EXPENSES_GRAPH_DATA, } from "../constants";

const initialState = {};

export const ExpensesGraphReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_EXPENSES_GRAPH_DATA:
            return action.data;
        case REMOVE_EXPENSES_GRAPH_DATA:
            return {};
        default:
            return state;
    }
}