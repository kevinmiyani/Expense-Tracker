import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback } from 'react'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLOR } from '../../helpers/colors'
import { useNavigation } from '@react-navigation/native';

const BackButton = () => {

    const navigation = useNavigation();
    const handleBackPress = useCallback(() => { if (navigation.canGoBack()) navigation.goBack() }, [navigation])

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={handleBackPress}
        >
            <Ionicons
                name='chevron-back-outline'
                size={ResponsiveSizeWp(25)}
                color={COLOR.WHITE}
            />
        </TouchableOpacity>
    )
}

export default memo(BackButton)

const styles = StyleSheet.create({
    container: {
        width: ResponsiveSizeWp(40),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
        paddingRight: ResponsiveSizeWp(2),
    },
})