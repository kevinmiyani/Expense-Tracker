import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { memo, useEffect, useRef, useState } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { TRANSACTION_MODES } from '../../../helpers/helper'
import { FontFamily } from '../../../helpers/fonts'

const TransactionModeSelection = ({
    disabled,
    selected,
    onSelect = () => { },
}) => {
    const animation = useRef(new Animated.Value(0)).current;

    const [width, setWidth] = useState(0);

    useEffect(() => {
        try {
            const index = TRANSACTION_MODES?.findIndex(mode => mode?.id === selected);
            Animated.spring(animation, {
                toValue: index,
                useNativeDriver: true,
            }).start();
        } catch (error) {
            console.log(error);
        }
    }, [selected])

    return (
        <View style={[styles.container, disabled && { opacity: 0.7 }]}>
            <Animated.View
                style={[styles.indicatorContainer, {
                    width: width,
                    transform: [
                        {
                            translateX: animation.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0, width],
                            })
                        },
                    ]
                }]}
            >
                <View style={styles.indicator} />
            </Animated.View>
            {
                TRANSACTION_MODES.map((mode, index) =>
                    <TouchableOpacity
                        key={index}
                        style={styles.button}
                        activeOpacity={1}
                        onLayout={layout => { if (width === 0) setWidth(layout.nativeEvent.layout.width) }}
                        onPress={() => { onSelect(mode) }}
                        disabled={disabled}
                    >
                        <Animated.Text style={[styles.buttonText, styles.buttonTextAbsolute]} numberOfLines={1}>
                            {mode?.name}
                        </Animated.Text>
                        <Animated.Text style={[styles.buttonText, {
                            opacity: animation.interpolate({
                                inputRange: [index - 1, index, index + 1],
                                outputRange: [1, 0, 1],
                            })
                        }]} numberOfLines={1}>
                            {mode?.name}
                        </Animated.Text>
                    </TouchableOpacity>
                )
            }
        </View>
    )
}

export default memo(TransactionModeSelection)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        height: ResponsiveSizeWp(55),
        borderRadius: ResponsiveSizeWp(18),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1.5),
        backgroundColor: COLOR.GREY,
    },
    button: {
        flex: 1,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    buttonText: {
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(15),
        color: COLOR.WHITE,
    },
    buttonTextAbsolute: {
        position: 'absolute',
        color: COLOR.PRIMARY,
    },
    indicatorContainer: {
        height: '100%',
        position: 'absolute',
        padding: ResponsiveSizeWp(5),
        justifyContent: 'center',
        alignItems: 'center',
    },
    indicator: {
        height: '100%',
        width: '100%',
        backgroundColor: COLOR.SECONDARY,
        borderRadius: ResponsiveSizeWp(11.5),
        position: 'absolute',
    },
})