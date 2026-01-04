import { REMOVE_INCOMES_GRAPH_DATA, SET_INCOMES_GRAPH_DATA } from "../constants"

export const setIncomesGraphInRedux = (data) => {
    return {
        type: SET_INCOMES_GRAPH_DATA,
        data: data,
    }
}

export const removeIncomesGraphFromRedux = () => {
    return {
        type: REMOVE_INCOMES_GRAPH_DATA,
        data: {},
    }
}