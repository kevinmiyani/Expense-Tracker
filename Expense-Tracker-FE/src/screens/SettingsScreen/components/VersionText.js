import { Platform, StyleSheet, Text } from 'react-native'
import React, { memo } from 'react'
import DeviceInfo from 'react-native-device-info'
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive';

const VersionText = () => {
    const version = DeviceInfo.getVersion() || '1.0.0';
    return (
        <Text style={styles.text} numberOfLines={1}>
            Version {version}
        </Text>
    )
}

export default memo(VersionText)

const styles = StyleSheet.create({
    text: {
        color: COLOR.LIGHTGREY_2,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(12),
        textAlign: 'center',
        alignItems: 'center',
        marginVertical: ResponsiveSizeWp(iOS_Device ? 20 : 15),
    }
})