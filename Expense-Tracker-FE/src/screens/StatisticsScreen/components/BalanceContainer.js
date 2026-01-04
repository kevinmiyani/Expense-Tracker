import { StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { getFromReducer, reducers } from '../../../redux/helper';
import { COLOR } from '../../../helpers/colors';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { FontFamily } from '../../../helpers/fonts';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { formateAmount } from '../../../helpers/helper-functions';

const BalanceContainer = () => {
    const data = getFromReducer(reducers.StatisticsGraphReducer)?.total;
    const { totalExpense, totalIncome } = data ?? {};
    return (
        <View style={styles.container}>
            <View style={[styles.balanceContainer]}>
                <View style={[styles.iconContainer, { backgroundColor: COLOR.SECONDARY_LIGHT }]}>
                    <FontAwesome6
                        name='arrow-down'
                        color={COLOR.PRIMARY}
                        size={ResponsiveSizeWp(10)}
                    />
                </View>
                <Text style={[styles.text, { color: COLOR.SECONDARY_LIGHT }]} numberOfLines={1}>
                    {formateAmount(totalIncome || 0)}
                </Text>
            </View>

            <View style={[styles.balanceContainer]}>
                <View style={[styles.iconContainer, { backgroundColor: COLOR.TOMETO_LIGHT }]}>
                    <FontAwesome6
                        name='arrow-up'
                        color={COLOR.PRIMARY}
                        size={ResponsiveSizeWp(10)}
                    />
                </View>
                <Text style={[styles.text, { color: COLOR.TOMETO_LIGHT, }]} numberOfLines={1}>
                    {formateAmount(totalExpense || 0)}
                </Text>
            </View>
        </View>
    )
}

export default memo(BalanceContainer)

const styles = StyleSheet.create({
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