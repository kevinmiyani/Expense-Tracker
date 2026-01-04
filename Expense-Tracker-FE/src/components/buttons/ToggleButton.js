
import { Animated, StyleSheet, TouchableOpacity, View, } from 'react-native'
import React, { memo, useEffect, useRef } from 'react'
import { COLOR } from '../../helpers/colors';
import { ResponsiveSizeWp } from '../../helpers/responsive';

const ToggleButton = ({
    width = ResponsiveSizeWp(55),
    value,
    onPress,
}) => {

    const animation = useRef(new Animated.Value(value ? 0 : 1)).current;

    const startAnimation = () => {
        Animated.timing(animation, {
            toValue: value ? 1 : 0,
            duration: 250,
            useNativeDriver: true,
        }).start();
    }

    useEffect(() => { startAnimation() }, [value])

    return (
        <View style={[
            { width: width, }
        ]}>
            <TouchableOpacity
                style={[styles.Button, {
                    borderColor: animation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [COLOR.TOMETO_LIGHT, COLOR.SECONDARY_LIGHT]
                    }),
                    borderWidth: ResponsiveSizeWp(1),
                }]}
                activeOpacity={1}
                onPress={() => onPress(!value)}
            >
                {/* Main Circle */}
                <Animated.View
                    style={[
                        styles.Circle, {
                            width: (width * 0.5) - ResponsiveSizeWp(9),
                            backgroundColor: animation.interpolate({
                                inputRange: [0, 1],
                                outputRange: [COLOR.TOMETO_LIGHT, COLOR.SECONDARY_LIGHT]
                            }),
                            transform: [{
                                translateX: animation.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [ResponsiveSizeWp(3), (width * 0.5) + ResponsiveSizeWp(3)]
                                })
                            }]
                        },
                    ]} >

                </Animated.View>
            </TouchableOpacity>
        </View>
    )
}

export default memo(ToggleButton)

const styles = StyleSheet.create({

    Button: {
        aspectRatio: 2 / 1,
        justifyContent: 'center',
        borderRadius: ResponsiveSizeWp(300),
        zIndex: -10,
    },
    Circle: {
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(200),
        zIndex: 100,
    },
})