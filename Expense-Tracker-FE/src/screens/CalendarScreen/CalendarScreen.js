import {
    View,
} from 'react-native'
import React from 'react'
import { styles } from './styles';
import useScreenHooks from './CalendarScreen.Hooks';
import MonthView from './components/MonthView';
import DaysView from './components/DaysView';
import CalendarView from './components/CalendarView';
import DetailCard from './components/DetailCard';

const CalendarScreen = () => {

    const {
        topSpace,
        month,
        selectedData,

        handleMonthChange,
        handleDayPress,
    } = useScreenHooks();

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <MonthView
                month={month}
                onMonthChange={handleMonthChange}
            />

            <DaysView />

            <CalendarView
                month={month}
                selectedDate={selectedData?.date}
                onDayPress={handleDayPress}
            />

            <DetailCard data={selectedData} />
        </View>
    )
}

export default CalendarScreen