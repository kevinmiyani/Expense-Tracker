import { SET_EXPENSES_GRAPH_DATA, REMOVE_EXPENSES_GRAPH_DATA } from "../constants"

export const setExpensesGraphReducernRedux = (data) => {
    return {
        type: SET_EXPENSES_GRAPH_DATA,
        data: data,
    }
}

export const removeExpensesGraphReducerFromRedux = () => {
    return {
        type: REMOVE_EXPENSES_GRAPH_DATA,
        data: {},
    }
}