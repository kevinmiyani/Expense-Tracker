import { StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../../helpers/colors'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import Feather from 'react-native-vector-icons/Feather';

const FloatingAddButton = ({
    onPress = () => { }
}) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
        >
            <Feather
                name={'plus'}
                color={COLOR.BLACK}
                size={ResponsiveSizeWp(25)}
            />
        </TouchableOpacity>
    )
}

export default memo(FloatingAddButton)

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        zIndex: 1000,
        backgroundColor: COLOR.SECONDARY_LIGHT,
        width: ResponsiveSizeWp(50),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(50),
        bottom: ResponsiveSizeWp(20),
        right: ResponsiveSizeWp(20),
        justifyContent: 'center',
        alignItems: 'center',
    },
})