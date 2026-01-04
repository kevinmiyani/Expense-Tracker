import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useMemo } from 'react'
import { COLOR } from '../../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp, screenHeight } from '../../../helpers/responsive'
import { FontFamily } from '../../../helpers/fonts'
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'
import { useDispatch } from 'react-redux'
import { STATISTICS_FILTERS_DATE_RANGE } from '../../../helpers/helper'
import { Screens } from '../../../navigation/helper'
import { setStatisticsFilterInRedux } from '../../../redux/StatisticsFilter/StatisticsFilterAction'
import { formateAmount, getMonthRange } from '../../../helpers/helper-functions'

const BalanceCard = ({
    data,
    index,
    animatedValue,
    zIndex,
    cardHeight,
    disabled,
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const month = useMemo(() => data?.month && moment(new Date(data?.month)).format('MMMM YYYY'), [data?.month])

    const label = useMemo(() => {
        switch (month) {
            case moment(new Date()).format('MMMM YYYY'):
                return 'Current Month';
            case moment(new Date()).subtract(1, 'month').format('MMMM YYYY'):
                return 'Last Month';
            default:
                return '';
        }
    }, [month])

    const inputRange = useMemo(() => [
        index - 3,
        index - 2,
        index - 1,
        index,
        index + 1,
        index + 2,
    ], [index]);

    const translateY = animatedValue?.interpolate({
        inputRange,
        outputRange: [ResponsiveSizeWp(64), ResponsiveSizeWp(64), ResponsiveSizeWp(32), 0, -(cardHeight + ResponsiveSizeWp(20)), -screenHeight],
    })

    const scale = animatedValue?.interpolate({
        inputRange,
        outputRange: [0.6, 0.6, 0.8, 1, 0.01, 0]
    })

    const opacity = animatedValue?.interpolate({
        inputRange,
        outputRange: [0, 1, 1, 1, 0, 0]
    });

    const backgroundColor = animatedValue?.interpolate({
        inputRange,
        outputRange: ['rgba(53, 53, 53, 1)', 'rgba(53, 53, 53, 1)', 'rgba(100, 100, 100, 1)', COLOR.WHITE, COLOR.WHITE, COLOR.WHITE]
    });

    const handleOnPress = useCallback(() => {
        const { startDate, endDate } = getMonthRange(data?.month);
        if (data?.month && startDate && endDate) {
            dispatch(setStatisticsFilterInRedux({ ...STATISTICS_FILTERS_DATE_RANGE, startDate, endDate }))
            navigation.navigate(Screens.StatisticsScreen);
        }
    }, [data?.month, STATISTICS_FILTERS_DATE_RANGE])

    return (
        <Animated.View
            style={[
                styles.wrapper,
                cardHeight && { height: cardHeight },
                {
                    zIndex: zIndex,
                    transform: [
                        { translateY },
                        { scale }
                    ],
                    opacity: opacity,
                }
            ]}
        >
            <TouchableOpacity
                style={[styles.container, { backgroundColor: backgroundColor, }]}
                activeOpacity={0.95}
                onPress={handleOnPress}
                disabled={disabled || !data?.month}
            >
                <View>
                    <Text style={styles.totalBalanceTitle}>Total Balance</Text>
                    <Text style={styles.totalBalanceText}>{formateAmount(typeof data?.totalBalance === 'number' ? data?.totalBalance : 0)}</Text>
                </View>

                <View style={styles.transactionValueContainer}>
                    <View style={styles.transactionValueInnerContainer}>
                        <View style={styles.titleContainer}>
                            <View style={styles.iconContainer}>
                                <FontAwesome6
                                    name='arrow-down'
                                    color={COLOR.BLACK}
                                    size={ResponsiveSizeWp(14)}
                                />
                            </View>
                            <Text style={styles.titleText} numberOfLines={1}>
                                Income
                            </Text>
                        </View>
                        <Text style={[styles.valueText, { color: COLOR.GREEN }]} numberOfLines={1}>
                            {formateAmount(typeof data?.totalIncome === 'number' ? data?.totalIncome : 0)}
                        </Text>
                    </View>

                    <View style={[styles.transactionValueInnerContainer]}>
                        <View style={[styles.titleContainer]}>
                            <View style={styles.iconContainer}>
                                <FontAwesome6
                                    name='arrow-up'
                                    color={COLOR.BLACK}
                                    size={ResponsiveSizeWp(14)}
                                />
                            </View>
                            <Text style={styles.titleText} numberOfLines={1}>
                                Expense
                            </Text>
                        </View>
                        <Text style={[styles.valueText, { color: COLOR.RED }]} numberOfLines={1}>
                            {formateAmount(typeof data?.totalExpense === 'number' ? data?.totalExpense : 0)}
                        </Text>
                    </View>
                </View>

                {
                    month &&
                    <View style={styles.monthContainer}>
                        <Text style={styles.monthText} numberOfLines={1}>
                            {month}
                        </Text>
                        {
                            label &&
                            <Text style={styles.monthLabelText} numberOfLines={1}>
                                ({label})
                            </Text>
                        }
                    </View>
                }
            </TouchableOpacity>
        </Animated.View>
    )
}

export default memo(BalanceCard)

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(25),
        position: 'absolute',
    },
    container: {
        width: '100%',
        backgroundColor: COLOR.WHITE,
        padding: ResponsiveSizeWp(25),
        borderRadius: ResponsiveSizeWp(25),
        justifyContent: 'space-between',
        height: '100%',
    },
    totalBalanceTitle: {
        fontFamily: FontFamily.SemiBold,
        color: COLOR.GREY,
        fontSize: ResponsiveSizeWp(17),
    },
    totalBalanceText: {
        fontFamily: FontFamily.Bold,
        color: COLOR.BLACK,
        fontSize: ResponsiveSizeWp(30),
        marginTop: iOS_Device && ResponsiveSizeWp(5),
    },
    transactionValueContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    transactionValueInnerContainer: {
        maxWidth: '50%',
    },
    titleContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(5),
    },
    titleText: {
        fontFamily: FontFamily.Medium,
        color: COLOR.GREY_2,
        fontSize: ResponsiveSizeWp(16),
    },
    valueText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(18),
        marginTop: iOS_Device && ResponsiveSizeWp(5),
    },
    iconContainer: {
        width: ResponsiveSizeWp(24),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.BLACK_10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ResponsiveSizeWp(40),
    },
    monthContainer: {
        position: 'absolute',
        zIndex: 10,
        top: ResponsiveSizeWp(26),
        right: ResponsiveSizeWp(26),
        alignItems: 'flex-end',
    },
    monthText: {
        fontFamily: FontFamily.Bold,
        color: COLOR.LIGHTGREY,
        fontSize: ResponsiveSizeWp(13),
    },
    monthLabelText: {
        fontFamily: FontFamily.Medium,
        color: COLOR.LIGHTGREY_2,
        fontSize: ResponsiveSizeWp(10),
        marginTop: iOS_Device ? ResponsiveSizeWp(2) : -ResponsiveSizeWp(2),
    },
})