import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FontFamily } from '../../../helpers/fonts';

const ActionButton = ({
    title,
    icon,
    rightText,
    iconBackgroundColor,
    onPress = () => { },
}) => {
    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <View style={[styles.imageStyle, { backgroundColor: iconBackgroundColor, }]}>
                <View style={[styles.initialContainer]}>
                    {icon}
                </View>
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.titleText} numberOfLines={1}>{title}</Text>
            </View>

            {rightText && <Text style={styles.rightText} numberOfLines={1}>{rightText}</Text>}

            <Ionicons
                name='chevron-forward-outline'
                size={ResponsiveSizeWp(23)}
                color={COLOR.WHITE}
            />
        </TouchableOpacity>
    )
}

export default memo(ActionButton)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: ResponsiveSizeWp(45),
        alignItems: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
    },
    imageStyle: {
        height: '100%',
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(4),
    },
    titleText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.Medium,
    },
    initialContainer: {
        width: ResponsiveSizeWp(25),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLOR.WHITE,
    },
    rightText: {
        color: COLOR.LIGHTGREY,
        fontSize: ResponsiveSizeWp(14),
        fontFamily: FontFamily.SemiBold,
    },
})