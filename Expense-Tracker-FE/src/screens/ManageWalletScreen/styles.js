import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'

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
    removeButton: {
        width: ResponsiveSizeWp(50),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.TOMETO_LIGHT,
        borderRadius: ResponsiveSizeWp(18),
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconPreview: {
        width: ResponsiveSizeWp(200),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(18),
    },
})