import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../helpers/responsive'
import vectorIcons from '../helpers/vector-icons'
import AnimatedIcon from './AnimatedIcon'
import { COLOR } from '../helpers/colors'
import { FontFamily } from '../helpers/fonts'
import useKeyboardStatus from '../hooks/ui/useKeyboardStatus'

const EmptyPlacholder = ({
    icon,
    iconSize,
    message,
    actionText,
    style,
    action = () => { },
}) => {
    const { keyboardVisible } = useKeyboardStatus();

    const ICON = icon?.icon && vectorIcons[icon?.icon];
    return (
        <View style={[styles.container, keyboardVisible !== true && { paddingBottom: ResponsiveSizeWp(120) }, style && style,]}>
            {
                ICON &&
                <AnimatedIcon size={iconSize}>
                    <ICON name={icon?.name} size={icon?.size || ResponsiveSizeWp(25)} color={COLOR.SECONDARY_LIGHT} />
                </AnimatedIcon>
            }

            {
                message &&
                <Text style={styles.desc}>
                    {message}
                </Text>
            }

            {
                actionText &&
                <TouchableOpacity style={styles.button} onPress={action}>
                    <Text style={styles.buttonText}>{actionText}</Text>
                </TouchableOpacity>
            }
        </View>
    )
}

export default memo(EmptyPlacholder)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: ResponsiveSizeWp(25),
        paddingBottom: ResponsiveSizeWp(25),
    },
    desc: {
        textAlign: 'center',
        marginVertical: iOS_Device ? ResponsiveSizeWp(5) : ResponsiveSizeWp(3),
        color: COLOR.LIGHTGREY,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(12),
        lineHeight: ResponsiveSizeWp(18),
        width: '70%',
    },
    button: {
        paddingHorizontal: ResponsiveSizeWp(18),
        backgroundColor: COLOR.SECONDARY,
        borderRadius: ResponsiveSizeWp(13),
        height: ResponsiveSizeWp(32),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ResponsiveSizeWp(10),
    },
    buttonText: {
        color: COLOR.PRIMARY,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(12),
    },
})