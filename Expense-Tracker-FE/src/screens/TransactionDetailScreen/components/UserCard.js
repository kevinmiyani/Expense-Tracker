import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React, { memo, useMemo, } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { getFromReducer, reducers } from '../../../redux/helper'
import { formateAmount } from '../../../helpers/helper-functions'
import { Screens } from '../../../navigation/helper'
import { useNavigation } from '@react-navigation/native'

const UserCard = ({
    data,
    isExpense,
    disabled,
}) => {
    const navigation = useNavigation();

    const isMe = getFromReducer(reducers.UserDataReducer)?._id === data?._id;

    const borderColor = useMemo(() => {
        if (isMe) return COLOR.GREY_2;
        else if (isExpense) return COLOR.SECONDARY_LIGHT;
        else return COLOR.TOMETO_LIGHT;
    }, [isMe, data, isExpense])

    const amountColor = useMemo(() => {
        if (isMe) return COLOR.LIGHTGREY;
        else if (isExpense) return COLOR.SECONDARY_LIGHT;
        else return COLOR.TOMETO_LIGHT;
    }, [isMe, data, isExpense])

    const handleOnPress = () => { navigation.navigate(Screens.UserInfoScreen, { data }) }

    return (
        <TouchableOpacity
            style={[styles.container, { borderColor: borderColor }]}
            disabled={disabled || isMe}
            onPress={handleOnPress}
        >
            <Image
                source={{ uri: data?.image }}
                style={styles.imageStyle}
                resizeMode='cover'
            />

            <Text style={styles.nameText} numberOfLines={1}>
                {isMe ? 'You' : data?.name}
            </Text>

            <Text style={[styles.amountText, { color: amountColor }]} numberOfLines={1}>
                {isNaN(data?.amount) ? 0 : formateAmount(data?.amount || 0)}
            </Text>
        </TouchableOpacity>
    )
}

export default memo(UserCard)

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
        gap: ResponsiveSizeWp(10),
    },
    imageStyle: {
        width: ResponsiveSizeWp(30),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
    },
    nameText: {
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(14),
        flex: 1,
    },
    amountText: {
        textAlign: 'right',
        fontFamily: FontFamily.SemiBold,
        color: COLOR.LIGHTGREY,
        fontSize: ResponsiveSizeWp(15),
    },
})