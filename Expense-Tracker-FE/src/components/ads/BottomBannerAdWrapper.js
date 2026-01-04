import { StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../helpers/colors'
import BottomBannerAd from './BottomBannerAd'

const BottomBannerAdWrapper = ({
    children,
}) => {
    return (
        <View style={styles.wrapper}>
            {children}
            <BottomBannerAd />
        </View>
    )
}

export default memo(BottomBannerAdWrapper)

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
    },
})