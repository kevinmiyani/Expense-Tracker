import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        gap: ResponsiveSizeWp(20),
    },
    paddingHorizontal: {
        width: '100%',
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(20),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(18),
        paddingHorizontal: ResponsiveSizeWp(20),
        marginBottom: -ResponsiveSizeWp(7),
    },
})