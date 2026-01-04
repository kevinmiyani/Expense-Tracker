import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useMemo } from 'react'
import moment from 'moment'
import { DATE_STORE_FORMAT, MONTH_DISPLAY_FORMAT, MONTH_STORE_FORMAT } from '../../../helpers/helper'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import VectorIcons from '../../../helpers/vector-icons'
import { getFromReducer, reducers } from '../../../redux/helper'

const dateCompare = (date1, date2) => moment(new Date(date1)).format(MONTH_STORE_FORMAT) === moment(new Date(date2)).format(MONTH_STORE_FORMAT)

const MonthView = ({
    month,
    onMonthChange = () => { },
}) => {

    const userCreateDate = getFromReducer(reducers.UserDataReducer)?.createdAt;
    const firstDate = moment(new Date(userCreateDate)).format(DATE_STORE_FORMAT);
    const { data: transactions } = getFromReducer(reducers.TransactionsReducer);

    const lastDate = useMemo(() => transactions[0]?.date, [transactions]);

    const preDisabled = useMemo(() => firstDate === undefined || dateCompare(firstDate, month), [month, firstDate]);
    const nextDisabled = useMemo(() => lastDate === undefined || dateCompare(lastDate, month), [month, lastDate]);

    const formattedMonth = moment(month)?.format(MONTH_DISPLAY_FORMAT)?.toString();

    const onNextPress = useCallback(() => { onMonthChange(1) }, []);
    const onPrePress = useCallback(() => { onMonthChange(-1) }, []);

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.button, { paddingRight: ResponsiveSizeWp(1.5) }, preDisabled && { opacity: 0.4 }]}
                onPress={onPrePress}
                disabled={preDisabled}
            >
                <VectorIcons.Ionicons
                    name='chevron-back-outline'
                    size={ResponsiveSizeWp(20)}
                    color={COLOR.WHITE}
                />
            </TouchableOpacity>

            <Text style={styles.monthText}>
                {formattedMonth}
            </Text>

            <TouchableOpacity
                style={[styles.button, { paddingLeft: ResponsiveSizeWp(1.5) }, nextDisabled && { opacity: 0.4 }]}
                onPress={onNextPress}
                disabled={nextDisabled}
            >
                <VectorIcons.Ionicons
                    name='chevron-forward-outline'
                    size={ResponsiveSizeWp(20)}
                    color={COLOR.WHITE}
                />
            </TouchableOpacity>
        </View>
    )
}

export default memo(MonthView)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(20),
        justifyContent: 'center',
    },
    monthText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(23),
        minWidth: '50%',
        textAlign: 'center',
    },
    button: {
        width: ResponsiveSizeWp(33),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(13),
        justifyContent: 'center',
        alignItems: 'center',
    }
})