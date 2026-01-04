import { StyleSheet } from 'react-native'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.PRIMARY,
        gap: ResponsiveSizeWp(20),
    },
    paddingHorizontal: {
        gap: ResponsiveSizeWp(20),
        width: '100%',
        paddingHorizontal: ResponsiveSizeWp(20),
    },
})