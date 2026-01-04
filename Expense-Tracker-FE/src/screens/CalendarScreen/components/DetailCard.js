import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import moment from 'moment'
import { DATE_DISPLAY_FORMAT, STATISTICS_FILTERS_DATE_RANGE } from '../../../helpers/helper'
import { FontFamily } from '../../../helpers/fonts'
import VectorIcons from '../../../helpers/vector-icons'
import { useDispatch } from 'react-redux'
import { setStatisticsFilterInRedux } from '../../../redux/StatisticsFilter/StatisticsFilterAction'
import { Screens } from '../../../navigation/helper'
import { useNavigation } from '@react-navigation/native'
import { formateAmount } from '../../../helpers/helper-functions'

const DetailCard = ({
    data,
}) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const { date, expense, income } = data || {};

    const handleOnPress = useCallback(() => {
        dispatch(setStatisticsFilterInRedux({ ...STATISTICS_FILTERS_DATE_RANGE, startDate: date, endDate: date, }))
        navigation.navigate(Screens.StatisticsScreen);
    }, [date])

    return (
        date &&
        <TouchableOpacity
            style={styles.wrapper}
            onPress={handleOnPress}
        >
            <Text style={styles.dateText}>
                {moment(new Date(date)).format(`${DATE_DISPLAY_FORMAT} (dddd)`).toString()}
            </Text>
            <View style={styles.container}>
                <View style={[styles.balanceContainer]}>
                    <View style={[styles.iconContainer, { backgroundColor: COLOR.SECONDARY_LIGHT }]}>
                        <VectorIcons.FontAwesome6
                            name='arrow-down'
                            color={COLOR.PRIMARY}
                            size={ResponsiveSizeWp(10)}
                        />
                    </View>
                    <Text style={[styles.text, { color: COLOR.SECONDARY_LIGHT }]} numberOfLines={1}>
                        {formateAmount(income || 0)}
                    </Text>
                </View>

                <View style={[styles.balanceContainer]}>
                    <View style={[styles.iconContainer, { backgroundColor: COLOR.TOMETO_LIGHT }]}>
                        <VectorIcons.FontAwesome6
                            name='arrow-up'
                            color={COLOR.PRIMARY}
                            size={ResponsiveSizeWp(10)}
                        />
                    </View>
                    <Text style={[styles.text, { color: COLOR.TOMETO_LIGHT, }]} numberOfLines={1}>
                        {formateAmount(expense || 0)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(DetailCard)

const styles = StyleSheet.create({
    wrapper: {
        alignSelf: 'center',
        paddingVertical: ResponsiveSizeWp(12),
        paddingHorizontal: ResponsiveSizeWp(20),
        backgroundColor: COLOR.GREY_3,
        borderRadius: ResponsiveSizeWp(15),
        gap: ResponsiveSizeWp(5),
    },
    dateText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(13),
        textAlign: 'center',
        marginBottom: iOS_Device ? ResponsiveSizeWp(2) : 0,
    },
    container: {
        flexDirection: 'row',
        gap: ResponsiveSizeWp(15),
        justifyContent: 'center',
    },
    balanceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(8),
    },
    text: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(16),
    },
    iconContainer: {
        width: ResponsiveSizeWp(18),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(18),
        justifyContent: 'center',
        alignItems: 'center',
    },
})