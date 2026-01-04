import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
    },
    contentContainer: {
        padding: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
    },
    cardContainer: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        gap: ResponsiveSizeWp(10),
    },
    iconContainer: {
        backgroundColor: COLOR.GREEN,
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
    createdAtText: {
        color: COLOR.WHITE_20,
        fontSize: ResponsiveSizeWp(9),
        fontFamily: FontFamily.Medium,
        width: '100%',
        textAlign: 'center',
    },
    walletsContainer: {
        width: '100%',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(5),
        alignItems: 'center',
    },
    actionButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(20),
        justifyContent: 'center',
    },
    actionButton: {
        aspectRatio: 1 / 1,
        height: ResponsiveSizeWp(50),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ResponsiveSizeWp(18),
    },
    actionNotAllowedText: {
        color: COLOR.WHITE_20,
        fontSize: ResponsiveSizeWp(10),
        fontFamily: FontFamily.SemiBold,
        width: '100%',
        textAlign: 'center',
        marginVertical: ResponsiveSizeWp(15),
    },
})