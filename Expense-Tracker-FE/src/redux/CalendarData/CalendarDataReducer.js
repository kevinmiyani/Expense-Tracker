import moment from "moment";
import { REMOVE_CALENDAR_DATA, SET_CALENDAR_DATA, } from "../constants";
import { MONTH_STORE_FORMAT } from "../../helpers/helper";

const initialState = {
    month: moment(new Date()).format(MONTH_STORE_FORMAT),
    data: [],
};

export const CalendarDataReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_CALENDAR_DATA:
            return action.data;
        case REMOVE_CALENDAR_DATA:
            return {
                month: moment(new Date()).format(MONTH_STORE_FORMAT),
                data: [],
            };;
        default:
            return state;
    }
}