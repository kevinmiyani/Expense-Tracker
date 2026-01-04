import moment from "moment"
import { REMOVE_CALENDAR_DATA, SET_CALENDAR_DATA } from "../constants"
import { MONTH_STORE_FORMAT } from "../../helpers/helper"

export const setCalendarDataInRedux = (data) => {
    return {
        type: SET_CALENDAR_DATA,
        data: data,
    }
}

export const removeCalendarDataFromRedux = () => {
    return {
        type: REMOVE_CALENDAR_DATA,
        data: {
            month: moment(new Date()).format(MONTH_STORE_FORMAT),
            data: [],
        },
    }
}