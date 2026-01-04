import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React, { memo, useCallback } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { useDispatch } from 'react-redux'
import { setStatisticsFilterInRedux } from '../../../redux/StatisticsFilter/StatisticsFilterAction'
import { getFromReducer, reducers } from '../../../redux/helper'

const FilterButton = ({
    data,
}) => {
    const dispatch = useDispatch();

    const selected = getFromReducer(reducers.StatisticsFilterReducer)?.id === data?.id;

    const handleOnPress = useCallback(() => {
        dispatch(setStatisticsFilterInRedux(data));
    }, [data])

    return (
        <TouchableOpacity
            style={[styles.container, selected && styles.selectedContainer]}
            activeOpacity={1}
            onPress={handleOnPress}
        >
            <Text style={[styles.text, selected && styles.selectedText]} numberOfLines={1}>
                {data?.title}
            </Text>
        </TouchableOpacity>
    )
}

export default memo(FilterButton)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: ResponsiveSizeWp(14),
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
        color: COLOR.PRIMARY,
    },
})