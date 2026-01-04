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
        gap: ResponsiveSizeWp(20),
        paddingTop: 0,
    },
    title: {
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(15),
        marginBottom: -ResponsiveSizeWp(15),
        textAlign: 'center',
    },
})