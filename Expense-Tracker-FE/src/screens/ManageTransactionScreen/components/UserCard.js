import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { SPLIT_DISTRIBUTION } from '../../../helpers/helper'
import VectorIcons from '../../../helpers/vector-icons'
import { getFromReducer, reducers } from '../../../redux/helper'
import { formateAmount } from '../../../helpers/helper-functions'

const UserCard = ({
    data,
    width,
    splitDistribution,
    onRemovePress = () => { },
    onAmountChange = () => { },
    onPartsChange = () => { },
}) => {

    const isMe = getFromReducer(reducers.UserDataReducer)?._id === data?._id;

    const [amount, setAmount] = useState(data?.amount?.toString());
    const [parts, setParts] = useState(data?.parts || 1);

    useEffect(() => {
        setParts(data?.parts || 1);
        setAmount(data?.amount?.toString() || 0);
    }, [splitDistribution])

    useEffect(() => {
        setParts(data?.parts || 1);
        setAmount(data?.amount?.toString() || 0);
    }, [data?._id])

    useEffect(() => { onPartsChange({ ...data, parts }) }, [parts, data?._id])

    useEffect(() => {
        if (splitDistribution === SPLIT_DISTRIBUTION[2].id) onAmountChange({ ...data, amount: amount?.toString()?.trim() ? amount : '0' })
    }, [amount])

    const handlePartChange = useCallback((parts) => {
        setParts(pre => {
            const newParts = pre + parts;
            if (newParts > 1) return newParts;
            return 1;
        })
    }, [])

    return (
        <View style={[styles.container, { width: width }]}>
            <Image
                source={{ uri: data?.image }}
                style={styles.imageStyle}
                resizeMode='cover'
            />

            <Text style={styles.nameText} numberOfLines={1} >
                {isMe ? 'You' : data?.name}
            </Text>

            {
                SPLIT_DISTRIBUTION[1].id === splitDistribution &&
                <View style={styles.partsContainer}>
                    <TouchableOpacity
                        style={[styles.partsButton, parts === 1 && { opacity: 0.5 },]}
                        onPress={() => { handlePartChange(-1); }}
                        disabled={parts === 1}
                    >
                        <VectorIcons.FontAwesome5
                            name={'minus'}
                            size={ResponsiveSizeWp(10)}
                            color={COLOR.WHITE}
                        />
                    </TouchableOpacity>

                    <Text style={styles.partsText} numberOfLines={1} ellipsizeMode='middle'>
                        {parts}x
                    </Text>

                    <TouchableOpacity
                        style={[styles.partsButton, parts === 20 && { opacity: 0.5 },]}
                        onPress={() => { handlePartChange(1); }}
                        disabled={parts === 20}
                    >
                        <VectorIcons.FontAwesome5
                            name={'plus'}
                            size={ResponsiveSizeWp(10)}
                            color={COLOR.WHITE}
                        />
                    </TouchableOpacity>
                </View>
            }

            {
                SPLIT_DISTRIBUTION[2].id !== splitDistribution ?
                    <Text style={styles.amountText} numberOfLines={1}>
                        {isNaN(data?.amount) ? 0 : formateAmount(data?.amount || 0).toLocaleString()}
                    </Text>
                    :
                    <TextInput
                        style={[styles.textInput]}
                        placeholderTextColor={COLOR.WHITE_40}
                        value={amount}
                        onChangeText={setAmount}
                        placeholder='0'
                        maxLength={10}
                        keyboardType={'number-pad'}
                        onBlur={() => {
                            if (amount?.trim()) onAmountChange({ ...data, amount: amount });
                            else onAmountChange({ ...data, amount: '0' });
                        }}
                    />
            }

            {
                isMe !== true &&
                <TouchableOpacity
                    style={[styles.removeButton]}
                    onPress={() => { onRemovePress(data); }}
                >
                    <VectorIcons.Ionicons
                        name={'close'}
                        size={ResponsiveSizeWp(17)}
                        color={COLOR.WHITE}
                    />
                </TouchableOpacity>
            }
        </View>
    )
}

export default memo(UserCard)

const styles = StyleSheet.create({
    container: {
        minHeight: ResponsiveSizeWp(110),
        backgroundColor: COLOR.GREY_3,
        paddingHorizontal: ResponsiveSizeWp(15),
        paddingVertical: ResponsiveSizeWp(15),
        borderRadius: ResponsiveSizeWp(18),
        alignItems: 'center',
        justifyContent: 'center',
    },
    imageStyle: {
        width: ResponsiveSizeWp(50),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(25),
    },
    nameText: {
        textAlign: 'center',
        fontFamily: FontFamily.SemiBold,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
        marginTop: iOS_Device ? ResponsiveSizeWp(10) : ResponsiveSizeWp(5),
    },
    amountText: {
        textAlign: 'center',
        fontFamily: FontFamily.SemiBold,
        color: COLOR.LIGHTGREY,
        fontSize: ResponsiveSizeWp(15),
        marginTop: iOS_Device ? ResponsiveSizeWp(5) : -ResponsiveSizeWp(2),
    },
    textInput: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(15),
        marginTop: iOS_Device ? ResponsiveSizeWp(10) : ResponsiveSizeWp(5),
        height: ResponsiveSizeWp(35),
        width: '100%',
        borderRadius: ResponsiveSizeWp(10),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1),
        backgroundColor: COLOR.GREY,
        paddingTop: 0,
        paddingBottom: 0,
        paddingHorizontal: ResponsiveSizeWp(10),
    },
    partsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ResponsiveSizeWp(10),
        marginTop: iOS_Device ? ResponsiveSizeWp(8) : ResponsiveSizeWp(6),
        marginBottom: iOS_Device ? 0 : ResponsiveSizeWp(1),
    },
    partsButton: {
        width: ResponsiveSizeWp(28),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(12),
        justifyContent: 'center',
        alignItems: 'center',
    },
    partsText: {
        textAlign: 'center',
        fontFamily: FontFamily.SemiBold,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
    },
    removeButton: {
        position: 'absolute',
        zIndex: 100,
        top: ResponsiveSizeWp(12),
        right: ResponsiveSizeWp(12),
    },
})