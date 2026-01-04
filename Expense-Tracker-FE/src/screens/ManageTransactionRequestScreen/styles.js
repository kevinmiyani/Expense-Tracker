import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import { SPLIT } from '../../helpers/helper'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
    },
    contentContainer: {
        padding: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        paddingTop: 0,
    },
    cardContainer: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        gap: ResponsiveSizeWp(10),
    },
    iconContainer: {
        backgroundColor: SPLIT?.color,
        height: ResponsiveSizeWp(45),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(13),
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ scale: 0.75 }],
        margin: -ResponsiveSizeWp(6),
    },
    iconCircle: {
        backgroundColor: COLOR.WHITE,
        width: ResponsiveSizeWp(25),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    typeText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
    },
    amountText: {
        color: COLOR.SECONDARY_LIGHT,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
        flex: 1,
        textAlign: 'right',
    },
    descContainer: {
        padding: ResponsiveSizeWp(10),
        backgroundColor: COLOR.GREY_3,
        borderRadius: ResponsiveSizeWp(10),
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.WHITE_10,
    },
    descText: {
        color: COLOR.WHITE_80,
        fontSize: ResponsiveSizeWp(14),
        fontFamily: FontFamily.Medium,
        lineHeight: ResponsiveSizeWp(20),
    },
    dateText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(12),
        fontFamily: FontFamily.Medium,
        width: '100%',
        textAlign: 'right',
    },
    separetorContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(10),
        alignSelf: 'center',
        marginTop: ResponsiveSizeWp(5),
    },
    separetorText: {
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE_80,
        fontSize: ResponsiveSizeWp(13),
    },
    separetorLine: {
        flex: 1,
        backgroundColor: COLOR.GREY_2,
        height: ResponsiveSizeWp(1),
        borderRadius: ResponsiveSizeWp(1),
    },
    awaitText: {
        fontFamily: FontFamily.Medium,
        color: COLOR.LIGHTGREY,
        fontSize: ResponsiveSizeWp(10),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(17),
    },
})