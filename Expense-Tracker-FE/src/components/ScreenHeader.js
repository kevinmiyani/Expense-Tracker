import { StyleSheet, Text, View } from 'react-native'
import React, { memo, useMemo } from 'react'
import BackButton from './buttons/BackButton'
import { ResponsiveSizeWp } from '../helpers/responsive'
import { useNavigation } from '@react-navigation/native'
import { COLOR } from '../helpers/colors'
import { FontFamily } from '../helpers/fonts'

const ScreenHeader = ({ title, backVisible, children }) => {
    const navigation = useNavigation();
    const hasParent = useMemo(() => {
        if (backVisible !== undefined) return backVisible;
        return navigation.canGoBack()
    }, [navigation, backVisible]);

    return (
        <View style={styles.container}>
            {hasParent && <BackButton />}
            <Text style={[styles.titleText, hasParent && !children && { paddingRight: ResponsiveSizeWp(50), }]}>{title}</Text>
            {children && children}
        </View>
    )
}

export default memo(ScreenHeader)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(10),
        paddingHorizontal: ResponsiveSizeWp(20),
    },
    titleText: {
        flex: 1,
        textAlign: 'center',
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(23),
    },
})