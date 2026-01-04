import { StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../../helpers/colors'
import { ResponsiveSizeWp } from '../../../helpers/responsive'

const SeparetorLine = () => {
    return (
        <View style={styles.container} />
    )
}

export default memo(SeparetorLine)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: COLOR.LIGHTGREY,
        height: ResponsiveSizeWp(1),
        borderRadius: ResponsiveSizeWp(1),
    }
})