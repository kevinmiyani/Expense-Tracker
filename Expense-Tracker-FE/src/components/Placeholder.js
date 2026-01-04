import { StyleSheet, Text } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../helpers/responsive'
import { COLOR } from '../helpers/colors'
import { FontFamily } from '../helpers/fonts'

const Placeholder = ({
    placeholder,
    optional,
}) => {
    return (
        <Text style={styles.placeholderText} numberOfLines={1}>
            {placeholder + ' '}
            {
                optional &&
                <Text style={{ fontSize: ResponsiveSizeWp(14), color: COLOR.WHITE_40, }}>
                    {typeof (optional) === 'string' ? `(${optional})` : `(Optional)`}
                </Text>
            }
        </Text>
    )
}

export default memo(Placeholder)

const styles = StyleSheet.create({
    placeholderText: {
        color: COLOR.LIGHTGREY_2,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(17),
        marginBottom: !iOS_Device && -ResponsiveSizeWp(5),
    },
})