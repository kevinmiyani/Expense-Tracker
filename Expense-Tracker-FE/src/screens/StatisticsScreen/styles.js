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
    graphContainer: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(20),
        marginBottom: iOS_Device ? 0 : -ResponsiveSizeWp(10),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(20),
        marginTop: -ResponsiveSizeWp(10),
    },
    listContentContainerStyle: {
        paddingBottom: ResponsiveSizeWp(30),
    },
    dateText: {
        color: COLOR.LIGHTGREY_2,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(10),
        alignSelf: 'flex-end',
        marginBottom: -ResponsiveSizeWp(10),
    },
})