import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { formateAmount } from '../../../helpers/helper-functions'
import { useNavigation } from '@react-navigation/native'
import { getFromReducer, reducers } from '../../../redux/helper'
import { Screens } from '../../../navigation/helper'

const User = ({
    data,
    color,
    sign,
    amount,
    disabled,
}) => {
    const navigation = useNavigation();

    const isMe = getFromReducer(reducers.UserDataReducer)?._id === data?._id;

    const handleOnPress = () => { navigation.navigate(Screens.UserInfoScreen, { data }) }

    return (
        <TouchableOpacity
            style={[styles.container, { borderColor: color }]}
            disabled={isMe || disabled}
            onPress={handleOnPress}
        >
            <Image
                source={{ uri: data?.image }}
                style={styles.imageStyle}
                resizeMode='cover'
            />
            <View style={styles.nameContainer}>
                <Text style={styles.nameText} numberOfLines={1}>
                    {data?.name}
                </Text>
                <Text style={[styles.amountText, { color: color }]} numberOfLines={1}>
                    {sign}{formateAmount(amount)}
                </Text>
            </View>
        </TouchableOpacity>
    )
}

export default memo(User)

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLOR.GREY_3,
        padding: ResponsiveSizeWp(10),
        borderRadius: ResponsiveSizeWp(18),
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.GREY_2,
        flexDirection: 'row',
        gap: ResponsiveSizeWp(7),
        flex: 1,
    },
    imageStyle: {
        width: ResponsiveSizeWp(30),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
    },
    nameContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    nameText: {
        width: '100%',
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
    },
    amountText: {
        width: '100%',
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(11),
        marginTop: iOS_Device ? ResponsiveSizeWp(4) : 0,
    },
})