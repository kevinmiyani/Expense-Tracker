import { StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import Feather from 'react-native-vector-icons/Feather';
import { COLOR } from '../../helpers/colors'

const ShareButton = ({
    onPress = () => { },
}) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
        >
            <Feather
                name='share'
                size={ResponsiveSizeWp(20)}
                color={COLOR.WHITE}
            />
        </TouchableOpacity>
    )
}

export default memo(ShareButton)

const styles = StyleSheet.create({
    container: {
        width: ResponsiveSizeWp(40),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
    },
})