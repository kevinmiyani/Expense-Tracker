import { StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { FontFamily } from '../../../helpers/fonts'
import { COLOR } from '../../../helpers/colors'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import SeparetorLine from './SeparetorLine'

const days = [
    `M`,
    `T`,
    `W`,
    `T`,
    `F`,
    `S`,
    `S`,
]

const DaysView = () => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                {
                    days?.map((day, index) =>
                        <Text
                            key={index}
                            style={[styles.dayText, index === days?.length - 1 && { color: COLOR.RED }]}
                        >
                            {day}
                        </Text>
                    )
                }
            </View>
            <SeparetorLine />
        </View>

    )
}

export default memo(DaysView)

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        paddingHorizontal: ResponsiveSizeWp(15),
        gap: ResponsiveSizeWp(10),
        marginTop: ResponsiveSizeWp(10),
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
    },
    dayText: {
        flex: 1,
        fontFamily: FontFamily.SemiBold,
        color: COLOR.WHITE,
        textAlign: 'center',
        fontSize: ResponsiveSizeWp(12),
    },
})