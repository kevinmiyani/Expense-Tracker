import { Platform } from "react-native"
import { TestIds } from "react-native-google-mobile-ads"

export const adIds = {
    bannerAdUnitId: {
        android: `ca-app-pub-6229975869182176/9084135794`,
        ios: `ca-app-pub-6229975869182176/5883257386`,
    },
    nativeAdUnitId: {
        android: `ca-app-pub-6229975869182176/4343493740`,
        ios: `ca-app-pub-6229975869182176/7635322756`,
    },
    interstitialAdUnitId: {
        android: `ca-app-pub-6229975869182176/2685382742`,
        ios: `ca-app-pub-6229975869182176/8882947821`,
    },
    rewardAdUnitId: {
        android: `ca-app-pub-6229975869182176/8616188665`,
        ios: `ca-app-pub-6229975869182176/8376515513`,
    },
}

export const BANNER_AD_DATA = {
    unitId: __DEV__ ? TestIds.ADAPTIVE_BANNER : adIds?.bannerAdUnitId[Platform.OS],
    requestOptions: {
        keywords: [
            'finance',
            'investment',
            'stocks',
            'savings',
            'mutual funds',
            'funds',
            'income',
            'spends',
            'gold',
            'stock market',
        ],
    },
}

export const INTERSTITIAL_AD_DATA = {
    unitId: __DEV__ ? TestIds.INTERSTITIAL : adIds?.interstitialAdUnitId[Platform.OS],
}

export const REWARD_AD_DATA = {
    unitId: __DEV__ ? TestIds.REWARDED : adIds?.rewardAdUnitId[Platform.OS],
}