import { StyleSheet, View, } from 'react-native'
import React, { useRef, memo, useState } from 'react';
import { BannerAd, BannerAdSize, useForeground } from 'react-native-google-mobile-ads';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import { BANNER_AD_DATA } from '../../helpers/ads';

const BottomBannerAd = () => {
    const bannerRef = useRef(null);
    const [adLoaded, setAdLoaded] = useState(false);

    useForeground(() => { iOS_Device && bannerRef?.current?.load(); });

    return (
        <View style={[styles.container, adLoaded === false && { height: 0 }]}>
            <BannerAd
                ref={bannerRef}
                unitId={BANNER_AD_DATA.unitId}
                size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                onAdLoaded={() => setAdLoaded(true)}
                requestOptions={BANNER_AD_DATA.requestOptions}
            />
        </View>
    )
}

export default memo(BottomBannerAd)

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        overflow: 'hidden',
        borderTopLeftRadius: ResponsiveSizeWp(20),
        borderTopRightRadius: ResponsiveSizeWp(20),
    },
})