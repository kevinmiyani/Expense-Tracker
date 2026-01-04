import { useCallback, useEffect, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import moment from "moment";
import { useCalendarData } from "../../utils/initialDataLoad";
import { MONTH_STORE_FORMAT } from "../../helpers/helper";
import { getFromReducer, reducers } from "../../redux/helper";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const { fetchCalendarData } = useCalendarData();

    // UseStates
    const calendarData = getFromReducer(reducers.CalendarDataReducer);
    const [month, setMonth] = useState(new Date());
    const [selectedData, setSelectedData] = useState({});

    // UseEffects
    useEffect(() => {
        fetchCalendarData(moment(month).format(MONTH_STORE_FORMAT));
    }, [month])

    useEffect(() => {
        setSelectedData({});
    }, [calendarData?.data])

    // Methods 
    const handleMonthChange = useCallback((month) => {
        setMonth(pre => moment(pre).add(month, 'month'));
        setSelectedData({});
    }, [])

    const handleDayPress = useCallback(setSelectedData, []);

    return {
        topSpace,
        month,
        selectedData,

        handleMonthChange,
        handleDayPress,
    };
}

export default useScreenHooks