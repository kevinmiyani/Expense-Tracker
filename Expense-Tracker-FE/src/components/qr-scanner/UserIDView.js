import React, { memo, } from 'react'
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { COLOR } from '../../helpers/colors';
import { FontFamily } from '../../helpers/fonts';

const UserIDView = ({
    data,
}) => {
    const id = data?.uniqueId;
    return (
        <View style={styles.container}>
            <Ionicons
                name={'qr-code-outline'}
                size={ResponsiveSizeWp(12)}
                color={COLOR.WHITE}
            />
            <Text style={styles.idText} numberOfLines={1}>
                {id}
            </Text>
        </View>
    )
}

export default memo(UserIDView)

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLOR.LIGHTGREY,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(13),
        height: ResponsiveSizeWp(30),
        borderRadius: ResponsiveSizeWp(13),
        gap: ResponsiveSizeWp(4),
    },
    idText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(10),
    },
})