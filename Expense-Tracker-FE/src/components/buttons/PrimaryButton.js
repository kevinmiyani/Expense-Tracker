import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { COLOR } from '../../helpers/colors'
import { FontFamily } from '../../helpers/fonts'

const PrimaryButton = ({
    title,
    onPress = () => { },
    children,
}) => {
    return (
        <View style={styles.container}>
            {children}
            <TouchableOpacity
                style={styles.button}
                onPress={onPress}
            >
                <Text style={styles.buttonText} numberOfLines={1}>{title}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(PrimaryButton)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        flexDirection: 'row',
        backgroundColor: COLOR.GREY_3,
        borderTopWidth: ResponsiveSizeWp(2),
        borderColor: COLOR.GREY,
    },
    button: {
        height: ResponsiveSizeWp(50),
        flex: 1,
        backgroundColor: COLOR.SECONDARY,
        borderRadius: ResponsiveSizeWp(18),
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(17),
        color: COLOR.BLACK,
    },
})