import { StatusBar, StyleSheet, View } from 'react-native'
import React from 'react'
import { COLOR } from './helpers/colors'
import { NavigationContainer } from '@react-navigation/native'
import { AuthStack, HomeStack } from './navigation/NavigationHandler'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { getFromReducer, reducers } from './redux/helper'
import ForceUpdateModal from './components/modal/ForceUpdateModal'
import { iOS_Device, ResponsiveSizeWp, useBottomSafeArea, useTopPadding } from './helpers/responsive'
import BackgroundBannerAd from './components/ads/BackgroundBannerAd'
// import BackgroundInterstitialAd from './components/ads/BackgroundInterstitialAd'
// import BackgroundRewardAd from './components/ads/BackgroundRewardAd'

GoogleSignin.configure({
  webClientId: '812961035885-je2ge0qkjic71gm69qvhjnu9a9cj1k61.apps.googleusercontent.com',
  iosClientId: '812961035885-95ihrou8mgivqpgu42ebqm2j6fslsaho.apps.googleusercontent.com',
});

const App = () => {
  const authToken = getFromReducer(reducers.AuthReducer);
  const topSpace = useTopPadding();
  const bottomSpace = useBottomSafeArea();

  return (
    <>
      <View style={[styles.adWrapper, { paddingTop: topSpace, }]}>
        <View style={styles.adContainer}>
          {/* <View style={styles.adButtonContainer}>
            <BackgroundInterstitialAd />
            <BackgroundRewardAd />
          </View> */}

          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
          <BackgroundBannerAd />
        </View>
      </View>

      <View style={[{ flex: 1, backgroundColor: COLOR.PRIMARY, }, !iOS_Device && { paddingBottom: bottomSpace, }]}>
        <StatusBar
          translucent
          backgroundColor={COLOR.TRANSPARANT}
          barStyle={'light-content'}
        />
        <NavigationContainer>
          {authToken?.trim() !== '' ? <HomeStack /> : <AuthStack />}
        </NavigationContainer>
        <ForceUpdateModal />
      </View>
    </>
  )
}

export default App

const styles = StyleSheet.create({
  adWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    position: 'absolute',
    overflow: 'hidden',
  },
  adContainer: {
    width: '100%',
  },
  adButtonContainer: {
    width: '100%',
    gap: ResponsiveSizeWp(10),
    marginVertical: ResponsiveSizeWp(15),
  },
})