import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { CALANDER_THEME, COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { useDispatch } from 'react-redux'
import { setStatisticsFilterInRedux } from '../../../redux/StatisticsFilter/StatisticsFilterAction'
import { getFromReducer, reducers } from '../../../redux/helper'
import { STATISTICS_FILTERS_DATE_RANGE } from '../../../helpers/helper'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Calendar } from 'react-native-calendars';
import moment from 'moment'
import { generateDateRange } from '../../../helpers/helper-functions'

const CalenderFilterButton = () => {
    const data = STATISTICS_FILTERS_DATE_RANGE;

    const dispatch = useDispatch();
    const initialLoad = useRef(true);
    const selected = getFromReducer(reducers.StatisticsFilterReducer)?.id === data?.id;
    const [modalVisible, setModalVisible] = useState(false);
    const [startDate, setStartDate] = useState(data.startDate);
    const [endDate, setEndDate] = useState(data.endDate);

    useEffect(() => {
        if (selected) {
            setStartDate(data?.startDate);
            setEndDate(data?.endDate);
        }
    }, [selected])

    useEffect(() => {
        if (initialLoad.current === false) {
            dispatch(setStatisticsFilterInRedux({
                ...data,
                startDate: startDate,
                endDate: endDate,
            }));
        } else {
            initialLoad.current = false;
        }

    }, [data, endDate, startDate])

    const handleOnPress = useCallback(() => {
        setModalVisible(true);
        if (selected !== true) dispatch(setStatisticsFilterInRedux(data));
    }, [selected, data])

    const hadleModalDismiss = useCallback(() => { setModalVisible(false) }, [])

    const handleStartDateSelection = useCallback((day) => {
        const selectedDay = day.dateString;

        if (!startDate || (startDate && endDate)) {
            // If no start date is set, or both start and end dates are set, reset the range
            setStartDate(selectedDay);
            setEndDate(null);
        } else if (
            new Date(selectedDay).getTime() < new Date(startDate).getTime()
        ) {
            // If the new day is before the start, reset to the new start date
            setStartDate(selectedDay);
            setEndDate(null);
        } else {
            setEndDate(selectedDay);
            setTimeout(() => {
                setModalVisible(false);
            }, 250); // Add a delay before closing the modal
        }
    }, [data, startDate, endDate]);

    return (
        <>
            <TouchableOpacity
                style={[styles.container, selected && styles.selectedContainer]}
                activeOpacity={1}
                onPress={handleOnPress}
            >
                <Ionicons
                    size={ResponsiveSizeWp(20)}
                    color={selected ? COLOR.PRIMARY : COLOR.WHITE}
                    name={'calendar'}
                />
            </TouchableOpacity>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType='fade'
                onRequestClose={hadleModalDismiss}
                onDismiss={hadleModalDismiss}
                statusBarTranslucent={true}
            >
                <View style={styles.calenderContainer}>
                    <TouchableOpacity
                        style={styles.DismissWrapper}
                        onPress={hadleModalDismiss}
                        activeOpacity={1}
                    />
                    <View
                        style={[styles.calender, { padding: ResponsiveSizeWp(5), backgroundColor: CALANDER_THEME.backgroundColor, }]}
                    >
                        <Calendar
                            theme={CALANDER_THEME}
                            onDayPress={handleStartDateSelection}
                            style={styles.calender}
                            current={moment().format('YYYY-MM-DD')}
                            markedDates={generateDateRange(startDate, endDate)}
                            markingType={'period'}
                            hideExtraDays={true}
                            staticHeader
                            enableSwipeMonths
                        />
                    </View>
                </View>
            </Modal>
        </>
    )
}

export default memo(CalenderFilterButton)

const styles = StyleSheet.create({
    container: {
        aspectRatio: 1 / 1,
        height: ResponsiveSizeWp(42),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: ResponsiveSizeWp(15),
        backgroundColor: COLOR.LIGHTGREY,
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.WHITE_20,
    },
    selectedContainer: {
        backgroundColor: COLOR.WHITE_80,
    },
    text: {
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
    },
    selectedText: {
        fontFamily: FontFamily.SemiBold,
        color: COLOR.BLACK,
    },
    DismissWrapper: {
        height: '100%',
        width: '100%',
        position: 'absolute',
    },
    calenderContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(20),
        backgroundColor: COLOR.BLACK_70,
    },
    calender: {
        borderRadius: ResponsiveSizeWp(20),
        width: '100%',
    }
})