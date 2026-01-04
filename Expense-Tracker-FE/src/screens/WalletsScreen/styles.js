import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: COLOR.BLACK,
    },
    balanceContainer: {
        width: '100%',
        height: ResponsiveSizeWp(200),
        justifyContent: 'center',
        alignItems: 'center',
        gap: iOS_Device && ResponsiveSizeWp(5),
        paddingHorizontal: ResponsiveSizeWp(20),
        paddingBottom: ResponsiveSizeWp(20),
    },
    balanceText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(40),
    },
    balanceTitle: {
        color: COLOR.WHITE_60,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(16),
    },
    walletContainer: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        borderTopLeftRadius: ResponsiveSizeWp(30),
        borderTopRightRadius: ResponsiveSizeWp(30),
    },
    walletHeaderContainer: {
        padding: ResponsiveSizeWp(25),
        alignItems: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(20),
        paddingBottom: ResponsiveSizeWp(15),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(20),
        flex: 1,
    },
    addButton: {
        backgroundColor: COLOR.SECONDARY_LIGHT,
        width: ResponsiveSizeWp(30),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(30),
        justifyContent: 'center',
        alignItems: 'center',
    },
    listStyle: {
        flex: 1,
    },
    listContentContainerStyle: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        paddingBottom: ResponsiveSizeWp(20),
    },
})