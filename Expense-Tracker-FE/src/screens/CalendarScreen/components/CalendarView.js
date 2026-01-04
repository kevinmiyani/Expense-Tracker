import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useEffect, useRef, useState } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { useCalendar } from '../../../hooks/calendar/useCalendar'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import moment from 'moment'
import { DATE_STORE_FORMAT } from '../../../helpers/helper'
import { getFromReducer, reducers } from '../../../redux/helper'
import { currencySymbol } from '../../../helpers/strings'
import { formattedNumber } from '../../../helpers/helper-functions'
import VectorIcons from '../../../helpers/vector-icons'

const CalendarView = ({
    selectedDate,
    month,
    onDayPress = () => { },
}) => {
    const scrollY = useRef(new Animated.Value(0)).current;
    const currentDate = moment(new Date()).format(DATE_STORE_FORMAT);
    const calendarData = getFromReducer(reducers.CalendarDataReducer)?.data;
    const { calendarDays } = useCalendar(month);

    const [cellHeight, setCellHeight] = useState(0);

    const rotate = cellHeight > 0 && scrollY.interpolate({
        inputRange: [0, cellHeight * 0.5, cellHeight * 0.5, cellHeight],
        outputRange: ['0deg', '0deg', '180deg', '180deg'],
        extrapolate: 'clamp',
    });

    useEffect(() => {
        scrollY.setValue(0);
    }, [calendarDays?.length > 35])

    return (
        <>
            <View
                style={styles.wrapper}
                onLayout={layout => { setCellHeight(layout.nativeEvent.layout.height / 5) }}
            >
                <Animated.ScrollView
                    style={{ flex: 1 }}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                        { useNativeDriver: true }
                    )}
                >
                    <View style={styles.daysGrid}>
                        {
                            calendarDays?.map((value, i) => {
                                const { day, active } = value || {};

                                if (!day) return <View key={i} style={styles.dayCell} />

                                const dayNumber = day?.date();
                                const formattedDate = moment(day)?.format(DATE_STORE_FORMAT);
                                const dateData = calendarData?.find(date => date?.date === formattedDate);

                                const { expense, income } = dateData || {};

                                const total = (income || 0) - (expense || 0)
                                const totalColor = total > 0 ? COLOR.SECONDARY_LIGHT : total < 0 ? COLOR.TOMETO_LIGHT : COLOR.LIGHTGREY

                                return (
                                    <View
                                        key={i}
                                        style={[styles.dayCell, { height: cellHeight, }]}
                                    >
                                        <TouchableOpacity
                                            style={[
                                                styles.day,
                                                selectedDate === formattedDate && { borderColor: totalColor, },
                                                active !== true && { opacity: 0.15 },
                                            ]}
                                            activeOpacity={1}
                                            onPress={() => {
                                                onDayPress({
                                                    expense: expense || 0,
                                                    income: income || 0,
                                                    date: formattedDate,
                                                })
                                            }}
                                            disabled={active !== true}
                                        >
                                            <View style={styles.indicatorContainer}>
                                                <View style={[styles.indicator, { backgroundColor: expense ? COLOR.TOMETO_LIGHT : COLOR.TRANSPARANT }]} />
                                                <View style={[styles.indicator, { backgroundColor: income ? COLOR.SECONDARY_LIGHT : COLOR.TRANSPARANT }]} />
                                            </View>

                                            <View style={styles.dayInnerContainer}>
                                                <View style={[styles.dayContainer, formattedDate === currentDate && { backgroundColor: COLOR.GREY_3, }]}>
                                                    <Text style={[styles.dayText,]}>
                                                        {dayNumber}
                                                    </Text>
                                                </View>

                                                <Text style={[styles.total, { color: totalColor }]} numberOfLines={1}>
                                                    {expense > income ? '- ' : income > expense ? '+ ' : ''}{currencySymbol}{formattedNumber(Math.abs(total))}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                )
                            })
                        }
                    </View>
                </Animated.ScrollView>
            </View>
            {
                calendarDays.length > 35 &&
                <Animated.View
                    style={[
                        styles.arrowContainer,
                        { transform: [{ rotate: rotate }] },
                    ]}
                >
                    <VectorIcons.Ionicons
                        name="chevron-down"
                        size={ResponsiveSizeWp(17)}
                        color={COLOR.LIGHTGREY_2}
                        style={styles.arrowDown}
                    />
                </Animated.View>
            }
        </>
    )
}

export default memo(CalendarView)

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        paddingHorizontal: ResponsiveSizeWp(15),
        marginTop: -ResponsiveSizeWp(20),
    },
    daysGrid: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayCell: {
        width: `${99.999 / 7}%`,
        borderBottomWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.LIGHTGREY,
        paddingVertical: ResponsiveSizeWp(10),
    },
    day: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: ResponsiveSizeWp(5),
        paddingHorizontal: ResponsiveSizeWp(5),
        borderWidth: ResponsiveSizeWp(1),
        borderRadius: ResponsiveSizeWp(8),
        borderColor: COLOR.TRANSPARANT,
        gap: ResponsiveSizeWp(2),
    },
    dayInnerContainer: {
        flex: 1,
        justifyContent: 'space-evenly',
        alignItems: 'center',
        width: '100%',
    },
    dayContainer: {
        width: ResponsiveSizeWp(32),
        aspectRatio: 1 / 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: ResponsiveSizeWp(13),
        overflow: 'hidden',
    },
    dayText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
        top: iOS_Device ? 0 : ResponsiveSizeWp(0.5),
    },
    indicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    total: {
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(9),
    },
    indicator: {
        width: ResponsiveSizeWp(5),
        borderRadius: ResponsiveSizeWp(3),
        aspectRatio: 1 / 1,
        overflow: 'hidden',
    },
    arrowContainer: {
        alignSelf: 'center',
        marginVertical: -ResponsiveSizeWp(10),
    },
    arrowDown: {
        alignSelf: 'center',
    },
})