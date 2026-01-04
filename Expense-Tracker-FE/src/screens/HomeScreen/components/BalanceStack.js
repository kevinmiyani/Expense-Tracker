import { Animated, StyleSheet, View } from 'react-native'
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getFromReducer, reducers } from '../../../redux/helper';
import BalanceCard from './BalanceCard';
import { ResponsiveSizeWp, screenWidth } from '../../../helpers/responsive';
import { Directions, Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';

const cardWidth = screenWidth - ResponsiveSizeWp(40);
const cardHeight = cardWidth / 1.9;

const BalanceStack = () => {
    const balances = getFromReducer(reducers.BalancesReducer);
    const data = useMemo(() => [balances, ...(balances.monthlyBalance || [])], [balances]);

    const [activeIndex, setActiveIndex] = useState(0);
    const animatedValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: activeIndex,
            duration: 350,
            useNativeDriver: true,
        }).start();
    }, [activeIndex]);

    const setActiveSlide = useCallback((newIndex) => {
        if (newIndex == data.length) {
            setActiveIndex(0);
        } else {
            setActiveIndex(newIndex);
        }
    }, [data?.length])

    const flingUp = Gesture.Fling().direction(Directions.UP).onEnd(() => {
        if (activeIndex != data.length) {
            setActiveSlide(activeIndex + 1);
        }
    })

    const flingDown = Gesture.Fling().direction(Directions.DOWN).onEnd(() => {
        if (activeIndex != 0) {
            setActiveSlide(activeIndex - 1);
        }
    })

    return (
        <View style={[styles.container, { height: cardHeight + ResponsiveSizeWp(30), }]}>
            <GestureHandlerRootView style={{ flex: 1, }}>
                <GestureDetector gesture={Gesture.Simultaneous(flingUp, flingDown)}>
                    <View style={{ flex: 1, }}>
                        {
                            data?.length < 3 ?
                                [1, 2, 3]?.map((_, index) => {
                                    const balance = data[index] ?? {};
                                    return (
                                        <BalanceCard
                                            key={index}
                                            index={index}
                                            data={balance}
                                            cardHeight={cardHeight}
                                            animatedValue={animatedValue}
                                            zIndex={13 - index}
                                            disabled={index != activeIndex}
                                        />
                                    )
                                })
                                :
                                data?.map((balance, index) => {
                                    return (
                                        <BalanceCard
                                            key={index}
                                            index={index}
                                            data={balance}
                                            cardHeight={cardHeight}
                                            animatedValue={animatedValue}
                                            zIndex={13 - index}
                                            disabled={index != activeIndex}
                                        />
                                    )
                                })
                        }
                    </View>
                </GestureDetector>
            </GestureHandlerRootView >
        </View>
    )
}

export default memo(BalanceStack)

const styles = StyleSheet.create({
    container: {
        zIndex: 10,
        width: '100%',
        overflow: 'visible',

    },
})