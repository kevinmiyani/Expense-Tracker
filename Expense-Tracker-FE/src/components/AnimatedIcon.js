import { Animated, StyleSheet, View } from 'react-native'
import React, { memo, useEffect, useRef } from 'react'
import { ResponsiveSizeWp } from '../helpers/responsive'
import { COLOR } from '../helpers/colors'

const AnimatedIcon = ({
    children,
    size = ResponsiveSizeWp(70),
}) => {

    const animation = useRef(new Animated.Value(0)).current;
    const duration = 500;

    useEffect(() => {
        const animationRef = Animated.loop(
            Animated.sequence([
                Animated.timing(animation, {
                    toValue: 1,
                    duration: duration,
                    useNativeDriver: true,
                }),
                Animated.timing(animation, {
                    toValue: 2,
                    duration: duration,
                    useNativeDriver: true,
                }),
            ])
        );

        animationRef.start();

        return () => animationRef.stop();
    }, [])

    return (
        <View style={[styles.wrapper, { width: size }]}>
            <View style={styles.iconContainer}>
                {children}
            </View>
            <Animated.View
                style={[styles.iconContainer, styles.iconBackground, {
                    transform: [{
                        scale: animation.interpolate({
                            inputRange: [0, 1, 2],
                            outputRange: [1, 1.3, 1],
                        })
                    }]
                }]}
            />
        </View>
    )
}

export default memo(AnimatedIcon)

const styles = StyleSheet.create({
    wrapper: {
        aspectRatio: 1 / 1,
        marginVertical: ResponsiveSizeWp(10),
    },
    iconBackground: {
        position: 'absolute',
        zIndex: 1,
    },
    iconContainer: {
        width: '100%',
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        backgroundColor: COLOR.SECONDARY_10,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
})