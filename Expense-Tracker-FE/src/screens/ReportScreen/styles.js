import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp, screenWidth } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ResponsiveSizeWp(20),
        marginTop: ResponsiveSizeWp(10),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(18),
    },
    contentContainer: {
        height: '100%',
        paddingTop: ResponsiveSizeWp(12),
    },
    pageStyle: {
        width: screenWidth,
        height: '100%',
        gap: ResponsiveSizeWp(12),
    },
})