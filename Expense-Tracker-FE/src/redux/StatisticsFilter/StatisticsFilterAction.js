import { REMOVE_STATISTICS_FILTER, SET_STATISTICS_FILTER } from "../constants"

export const setStatisticsFilterInRedux = (data) => {
    return {
        type: SET_STATISTICS_FILTER,
        data: data,
    }
}

export const removeStatisticsFilterFromRedux = () => {
    return {
        type: REMOVE_STATISTICS_FILTER,
        data: {},
    }
}