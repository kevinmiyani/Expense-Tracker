import { Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View, } from 'react-native'
import React, { memo, useState, useEffect, useRef } from 'react';
import { InterstitialAd, AdEventType, } from 'react-native-google-mobile-ads';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { INTERSTITIAL_AD_DATA } from '../../helpers/ads';
import { COLOR } from '../../helpers/colors';
import { FontFamily } from '../../helpers/fonts';

const adUnitId = INTERSTITIAL_AD_DATA.unitId;

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    keywords: ['fashion', 'clothing'],
});

const interval = 180;

const BackgroundInterstitialAd = () => {
    const [adLoaded, setAdLoaded] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const intervalId = useRef('');

    useEffect(() => {
        const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
            setAdLoaded(true);
        });

        const unsubscribeOpened = interstitial.addAdEventListener(AdEventType.OPENED, () => {
            if (Platform.OS === 'ios') StatusBar.setHidden(true);
        });

        const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
            if (Platform.OS === 'ios') StatusBar.setHidden(false);
            setAdLoaded(false);
        });

        return () => {
            unsubscribeLoaded();
            unsubscribeOpened();
            unsubscribeClosed();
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
        if (seconds <= 0) interstitial?.load();
    }, [seconds])

    const min = Math?.floor(seconds / 60);
    const sec = seconds - (min * 60);
    const formattedTime = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

    if (!adLoaded) return (
        <View style={styles.container}>
            <Text style={styles.adLoaded}>
                {`Ad will load in ${formattedTime}`}
            </Text>
        </View>
    );

    if (seconds <= 1) return (
        <TouchableOpacity
            onPress={() => {
                interstitial?.show();
                setSeconds(interval);
            }}
            style={styles.container}
        >
            <Text style={styles.adLoaded}>
                {`Show Ad Now`}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.adLoaded}>
                Ad Loaded
            </Text>
        </View>
    )
}

export default memo(BackgroundInterstitialAd)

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