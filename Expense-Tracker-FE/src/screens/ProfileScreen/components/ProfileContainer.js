import { Image, StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { getFromReducer, reducers } from '../../../redux/helper'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';

const ProfileContainer = () => {
    const data = getFromReducer(reducers.UserDataReducer);
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: data?.image }}
                style={styles.imageStyle}
                resizeMode='cover'
            />
            <Text style={styles.nameText} numberOfLines={1}>
                {data?.name}
            </Text>
            <Text style={styles.emailText} numberOfLines={1} ellipsizeMode='middle'>
                {data?.email}
            </Text>
        </View>
    )
}

export default memo(ProfileContainer)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
    },
    imageStyle: {
        width: ResponsiveSizeWp(130),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(130),
        overflow: 'hidden',
        borderWidth: ResponsiveSizeWp(2),
        borderColor: COLOR.WHITE,
    },
    nameText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(25),
        color: COLOR.WHITE,
        marginTop: ResponsiveSizeWp(20),
    },
    emailText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(15),
        color: COLOR.LIGHTGREY,
        marginTop: iOS_Device ? ResponsiveSizeWp(5) : 0,
    },
})