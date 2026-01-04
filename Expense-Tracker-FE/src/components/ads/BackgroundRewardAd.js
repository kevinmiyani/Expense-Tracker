import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native'
import React, { memo, useState, useEffect, useRef } from 'react';
import { RewardedAd, RewardedAdEventType, } from 'react-native-google-mobile-ads';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { REWARD_AD_DATA } from '../../helpers/ads';
import { COLOR } from '../../helpers/colors';
import { FontFamily } from '../../helpers/fonts';

const adUnitId = REWARD_AD_DATA.unitId;

const rewarded = RewardedAd.createForAdRequest(adUnitId, {
    keywords: ['fashion', 'clothing'],
});

const interval = 180;

const BackgroundRewardAd = () => {
    const [adLoaded, setAdLoaded] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const intervalId = useRef('');

    useEffect(() => {
        const unsubscribeLoaded = rewarded.addAdEventListener(
            RewardedAdEventType.LOADED,
            () => {
                setAdLoaded(true);
            },
        );
        const unsubscribeEarned = rewarded.addAdEventListener(
            RewardedAdEventType.EARNED_REWARD,
            reward => {
                setAdLoaded(false);
                // console.log('User earned reward of ', reward);
            },
        );

        // Unsubscribe from events on unmount
        return () => {
            unsubscribeLoaded();
            unsubscribeEarned();
        };
    }, []);

    useEffect(() => {
        clearInterval(intervalId.current);
        if (adLoaded !== true) {
            intervalId.current = setInterval(() => {
                setSeconds(pre => pre > 0 ? pre - 1 : pre);
            }, 1000);
        }
    }, [adLoaded])

    useEffect(() => {
        if (seconds <= 0) rewarded?.load();
    }, [seconds])

    const min = Math?.floor(seconds / 60);
    const sec = seconds - (min * 60);
    const formattedTime = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

    if (!adLoaded) return (
        <View style={styles.container}>
            <Text style={styles.adLoaded}>
                {`Reward Ad will load in ${formattedTime}`}
            </Text>
        </View>
    );

    if (seconds <= 1) return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => {
                rewarded?.show();
                setSeconds(interval);
            }}
        >
            <Text style={styles.adLoaded}>
                {`Show Reward Ad Now`}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.adLoaded}>
                Reward Ad Loaded
            </Text>
        </View>
    )
}

export default memo(BackgroundRewardAd)

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: ResponsiveSizeWp(30),
        paddingVertical: ResponsiveSizeWp(10),
        alignSelf: 'center',
        backgroundColor: COLOR.PRIMARY,
        borderRadius: ResponsiveSizeWp(10),
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.SECONDARY_LIGHT,
    },
    adLoaded: {
        alignSelf: 'center',
        textAlign: 'center',
        color: COLOR.SECONDARY_LIGHT,
        fontFamily: FontFamily.SemiBold,
    },
})