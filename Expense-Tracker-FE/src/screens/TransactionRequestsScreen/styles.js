import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        gap: ResponsiveSizeWp(20),
    },
    loaderContainer: {
        height: ResponsiveSizeWp(70),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    }
})