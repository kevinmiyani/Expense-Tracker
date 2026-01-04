import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        gap: ResponsiveSizeWp(20),
    },
    headerContainer: {
        flexDirection: 'row',
        paddingHorizontal: ResponsiveSizeWp(20),
        alignItems: 'center',
        gap: ResponsiveSizeWp(15),
    },
    infoContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(7),
    },
    helloText: {
        color: COLOR.WHITE_60,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(16),
    },
    nameText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(20),
    },
    button: {
        width: ResponsiveSizeWp(40),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        backgroundColor: COLOR.GREY_2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileStyle: {
        width: '100%',
        height: '100%',
        borderRadius: ResponsiveSizeWp(40),
    },
    cardContainer: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(20),
        marginBottom: iOS_Device ? 0 : -ResponsiveSizeWp(10),
    },
    titleText: {
        flex: 1,
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(20),
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    requestButton: {
        backgroundColor: COLOR.SECONDARY_10,
        paddingHorizontal: ResponsiveSizeWp(12),
        borderRadius: ResponsiveSizeWp(11),
        height: ResponsiveSizeWp(25),
        justifyContent: 'center',
        alignItems: 'center',
    },
    requestButtonText: {
        color: COLOR.SECONDARY_LIGHT,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(12),
    },
})