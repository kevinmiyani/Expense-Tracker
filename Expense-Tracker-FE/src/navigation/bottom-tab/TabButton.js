import { StyleSheet, TouchableOpacity, } from 'react-native'
import React, { memo, } from 'react'
import { ResponsiveSizeWp } from '../../helpers/responsive';

export default TabButton = memo(({ data, onPress, focused, }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={1}
            style={[styles.TabButtonView]}
        >
            {focused ? data.selectedIcon : data.icon}
        </TouchableOpacity>
    )
})

const styles = StyleSheet.create({
    TabButtonView: {
        flex: 1,
        paddingVertical: ResponsiveSizeWp(15),
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
})