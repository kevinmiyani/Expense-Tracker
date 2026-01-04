import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback } from 'react'
import { ResponsiveSizeWp } from '../helpers/responsive'
import { COLOR } from '../helpers/colors'
import { FontFamily } from '../helpers/fonts'
import Ionicons from 'react-native-vector-icons/Ionicons'

const Searchbar = ({
    value,
    placeholder = 'income...',
    onChangeText = () => { },
}) => {

    const handleClear = useCallback(() => { onChangeText('') }, [])

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.textInput}
                placeholder={placeholder}
                placeholderTextColor={COLOR.WHITE_40}
                value={value}
                onChangeText={onChangeText}
                maxLength={200}
                keyboardType='default'
            />

            {
                value?.length > 0 &&
                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={handleClear}
                >
                    <Ionicons
                        name={'close'}
                        color={COLOR.WHITE}
                        size={ResponsiveSizeWp(20)}
                    />
                </TouchableOpacity>
            }
        </View>
    )
}

export default memo(Searchbar)

const styles = StyleSheet.create({
    container: {
        height: ResponsiveSizeWp(55),
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1.5),
        backgroundColor: COLOR.GREY,
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        paddingHorizontal: ResponsiveSizeWp(15),
    },
    textInput: {
        flex: 1,
        height: '100%',
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
    },
    clearButton: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
    },
})