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
})