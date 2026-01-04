import { Platform, StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        padding: ResponsiveSizeWp(30),
        paddingBottom: iOS_Device ? ResponsiveSizeWp(10) : 0,
        gap: ResponsiveSizeWp(20),
    },
    ContentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    BannerStyle: {
        width: '90%',
        aspectRatio: 1 / 1,
        resizeMode: 'contain',
    },
    Button: {
        width: '100%',
        padding: ResponsiveSizeWp(10),
        borderRadius: ResponsiveSizeWp(17),
        backgroundColor: COLOR.SECONDARY,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        height: ResponsiveSizeWp(50),
        marginTop: ResponsiveSizeWp(10),
        marginBottom: ResponsiveSizeWp(20),
    },
    ButtonText: {
        color: COLOR.BLACK,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(18),
    },
    TitleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(30),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(40),
    },
    DescText: {
        color: COLOR.LIGHTGREY,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(18),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(25),
        marginTop: -ResponsiveSizeWp(10),
    },
})