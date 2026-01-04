import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useState } from 'react'
import { COLOR } from '../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp, useBottomPadding } from '../../helpers/responsive';
import { FontFamily } from '../../helpers/fonts';
import Placeholder from '../Placeholder';
import Ionicons from 'react-native-vector-icons/Ionicons'
import BottomSheet from '../bottomsheet/BottomSheet';
import { WALLETS_TYPES } from '../../helpers/helper';
import { formateAmount } from '../../helpers/helper-functions';

const ItemButton = memo(({
    data,
    isSelected,
    labelField,
    onPress = () => { },
}) => {
    const type = WALLETS_TYPES.find((type) => type?.id === data?.type);
    const extraInfo = data?.type !== WALLETS_TYPES[0].id && `(${type?.name})`;
    return (
        <TouchableOpacity
            style={[styles.itemButtonStyle]}
            onPress={() => { onPress(data) }}
            activeOpacity={1}
        >
            <View style={styles.itemContentWrapper}>
                <Text style={[styles.itemTextStyle]}>
                    {typeof (data) === 'string' ? data : data[labelField]}
                </Text>
                {
                    typeof (data?.balance) === 'number' &&
                    <Text style={[styles.itemBalanceText]}>
                        {formateAmount(data?.balance) + ' '}
                        {
                            extraInfo &&
                            <Text style={{ fontFamily: FontFamily.Regular, fontSize: ResponsiveSizeWp(10) }}>
                                {extraInfo}
                            </Text>
                        }
                    </Text>
                }
            </View>

            <View style={[styles.selectedItemContainer, isSelected && { borderColor: COLOR.SECONDARY }]}>
                {isSelected && <View style={styles.selectedItem} />}
            </View>
        </TouchableOpacity>
    )
})

const SelectionList = ({
    placeholder,
    optional,
    data,
    selected,
    onSelect = () => { },
    valueField = 'id',
    labelField = 'name',
    disabled = false,
}) => {
    const bottomSpace = useBottomPadding();

    const [visible, setVisible] = useState(false);

    const handleSelection = useCallback((data) => {
        onSelect(data);
        setVisible(false);
    }, [])

    return (
        <>
            <View style={[styles.container, disabled && { opacity: 0.5 }]}>
                <Placeholder placeholder={placeholder} optional={optional} />

                <TouchableOpacity
                    style={[styles.button]}
                    onPress={() => { setVisible(true) }}
                    activeOpacity={1}
                    disabled={disabled}
                >
                    <Text style={[styles.buttonText]} numberOfLines={1}>
                        {
                            selected ?
                                typeof (selected) === 'string' ?
                                    selected :
                                    selected[labelField] :
                                `Select ${placeholder?.trim()}`
                        }
                    </Text>

                    <Ionicons
                        name='chevron-down'
                        size={ResponsiveSizeWp(20)}
                        color={COLOR.WHITE}
                    />
                </TouchableOpacity>
            </View>

            <BottomSheet
                visible={visible}
                onDismiss={() => setVisible(false)}
            >
                <FlatList
                    data={data}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={{
                        paddingHorizontal: ResponsiveSizeWp(25),
                        paddingBottom: bottomSpace,
                    }}
                    renderItem={({ item }) =>
                        <ItemButton
                            data={item}
                            isSelected={
                                typeof (item) === 'string' ?
                                    selected === item :
                                    selected[valueField] === item[valueField]
                            }
                            onPress={handleSelection}
                            labelField={labelField}
                        />
                    }
                />
            </BottomSheet>
        </>
    )
}

export default memo(SelectionList)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
        zIndex: 1000,
    },
    button: {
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
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
        flex: 1,
    },
    itemButtonStyle: {
        width: '100%',
        paddingVertical: ResponsiveSizeWp(10),
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemContentWrapper: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(3),
    },
    itemTextStyle: {
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(17),
        color: COLOR.WHITE,
    },
    itemBalanceText: {
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
        color: COLOR.WHITE_50,
        marginTop: !iOS_Device && -ResponsiveSizeWp(3)
    },
    selectedItemContainer: {
        width: ResponsiveSizeWp(25),
        borderRadius: ResponsiveSizeWp(20),
        borderWidth: ResponsiveSizeWp(2),
        borderColor: COLOR.LIGHTGREY,
        aspectRatio: 1 / 1,
        padding: ResponsiveSizeWp(4),
    },
    selectedItem: {
        width: '100%',
        height: '100%',
        borderRadius: ResponsiveSizeWp(20),
        backgroundColor: COLOR.SECONDARY,
    },
})