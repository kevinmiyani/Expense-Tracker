import { SET_STATISTICS_GRAPH_DATA, REMOVE_STATISTICS_GRAPH_DATA } from "../constants"

export const setStatisticsGraphInRedux = (data) => {
    return {
        type: SET_STATISTICS_GRAPH_DATA,
        data: data,
    }
}

export const removeStatisticsGraphFromRedux = () => {
    return {
        type: REMOVE_STATISTICS_GRAPH_DATA,
        data: {},
    }
}