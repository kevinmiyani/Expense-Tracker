import { Animated, StyleSheet, TouchableOpacity, View, } from 'react-native'
import React, { memo, } from 'react'
import { ResponsiveSizeWp, screenWidth } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { USER_INFO_TRANSACTION_TABS } from '../../../helpers/helper'
import { FontFamily } from '../../../helpers/fonts'

const BUTTON_HEIGHT = ResponsiveSizeWp(40);
const LINE_WIDTH = (screenWidth - ResponsiveSizeWp(40)) / 2;

const Tabs = ({
    postion,
    onChange = () => { },
}) => {

    const inputRange = [0, screenWidth];

    return (
        <Animated.View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => { onChange(0) }}
                activeOpacity={1}
            >
                <Animated.Text style={[styles.buttonText, {
                    opacity: postion.interpolate({
                        inputRange,
                        outputRange: [1, 0.4],
                    }),
                }]}>
                    {USER_INFO_TRANSACTION_TABS[0]?.name}
                </Animated.Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => { onChange(screenWidth) }}
                activeOpacity={1}
            >
                <Animated.Text style={[styles.buttonText, {
                    opacity: postion.interpolate({
                        inputRange,
                        outputRange: [0.4, 1],
                    }),
                }]}>
                    {USER_INFO_TRANSACTION_TABS[1]?.name}
                </Animated.Text>
            </TouchableOpacity>

            <Animated.View
                style={[styles.indicator, {
                    transform: [{
                        translateX: postion.interpolate({
                            inputRange,
                            outputRange: [0, LINE_WIDTH],
                        }),
                    }]
                }]}
            >
                <View style={styles.indicatorLine} />
            </Animated.View>
        </Animated.View>
    )
}

export default memo(Tabs)

const styles = StyleSheet.create({
    container: {
        height: BUTTON_HEIGHT,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -ResponsiveSizeWp(10),
    },
    button: {
        height: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    buttonText: {
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
    },
    indicator: {
        height: ResponsiveSizeWp(2),
        width: LINE_WIDTH,
        position: 'absolute',
        bottom: 0,
        paddingHorizontal: ResponsiveSizeWp(20),
    },
    indicatorLine: {
        width: '100%',
        height: '100%',
        borderRadius: ResponsiveSizeWp(10),
        backgroundColor: COLOR.LIGHTGREY_2,
    }
})