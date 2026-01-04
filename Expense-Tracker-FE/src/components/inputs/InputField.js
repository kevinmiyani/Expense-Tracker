import { StyleSheet, TextInput, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import Placeholder from '../Placeholder'

const InputField = ({
    placeholder,
    value,
    onChangeText = () => { },
    keyboardType,
    multiline,
    optional,
    maxLength = 200,
}) => {
    return (
        <View style={[styles.container]}>
            <Placeholder placeholder={placeholder} optional={optional} />
            <TextInput
                style={[styles.textInput, multiline && { height: ResponsiveSizeWp(150), paddingVertical: ResponsiveSizeWp(15), textAlignVertical: 'top', }]}
                placeholderTextColor={COLOR.WHITE_40}
                placeholder='Add here...'
                value={value}
                onChangeText={onChangeText}
                maxLength={maxLength}
                keyboardType={keyboardType ?? 'default'}
                multiline={multiline}
                textAlignVertical={multiline && 'top'}
            />
        </View>
    )
}

export default memo(InputField)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
    },
    textInput: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
        height: ResponsiveSizeWp(55),
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1.5),
        backgroundColor: COLOR.GREY,
        paddingHorizontal: ResponsiveSizeWp(15),
    },
})