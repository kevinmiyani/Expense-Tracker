import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { useNavigation } from '@react-navigation/native';
import { Screens } from '../../navigation/helper';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import { COLOR } from '../../helpers/colors';
import { FontFamily } from '../../helpers/fonts';
import { useAnimationRange } from '../../hooks/ui/useAnimationRange';

const FriendCard = ({
    index,
    data,
    scrollY,
    height,
    noOfItems,
    animated,
}) => {

    const navigation = useNavigation();

    const { inputRange, scaleRange, translateYRange } = useAnimationRange(index, height, noOfItems);

    const scale = inputRange?.length > 2 && inputRange?.length === scaleRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: scaleRange,
    })

    const translateY = inputRange?.length > 2 && inputRange?.length === translateYRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: translateYRange,
    })

    const handleOnPress = () => { navigation.navigate(Screens.UserInfoScreen, { data }) }

    return (
        <TouchableOpacity
            style={[styles.container,
            animated && scale && translateY && {
                opacity: scale,
                transform: [{ translateY }, { scale },],
            }]}
            activeOpacity={0.8}
            onPress={handleOnPress}
        >
            <Image
                source={{ uri: data?.image }}
                resizeMode='cover'
                style={[styles.image]}
            />

            <View style={styles.contentContainer}>
                <Text style={styles.nameText} numberOfLines={1}>{data?.name}</Text>
                <Text style={styles.emailText} numberOfLines={1}>{data?.email}</Text>
                <Text style={[styles.uniqueIdText, data?.active && { color: COLOR.SECONDARY }]} numberOfLines={1}>{data?.uniqueId}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default memo(FriendCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(10),
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        alignItems: 'center',
    },
    image: {
        backgroundColor: COLOR.GREY_2,
        height: ResponsiveSizeWp(60),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(13),
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(3),
    },
    nameText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
    },
    emailText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(13),
        fontFamily: FontFamily.Medium,
        marginTop: !iOS_Device ? -ResponsiveSizeWp(5) : 0,
        flex: 1,
    },
    uniqueIdText: {
        color: COLOR.TOMETO,
        fontSize: ResponsiveSizeWp(12),
        fontFamily: FontFamily.SemiBold,
    },
})