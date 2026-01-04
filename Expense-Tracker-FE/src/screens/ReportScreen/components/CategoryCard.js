import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import { Screens } from '../../../navigation/helper';
import { CategoryIcon } from '../../../assets/assets';
import { formateAmount } from '../../../helpers/helper-functions';

const offset = (index, height) => height * index;

const ranges = (index, element, noOfItems) => {
    const total = noOfItems + 5;
    const data = Array.from({ length: total });
    const inputRange = data.map((_, i) => offset(index + (i - noOfItems - 1), element));
    const scaleRange = data.map((_, i) => i >= total - 2 ? 0 : i === 0 ? 0 : i < 2 ? 0.8 : 1);
    const translateYRange = data.map((_, i) => i >= total - 3 ? element : 0)
    return { inputRange, scaleRange, translateYRange }
}

const CategoryCard = ({
    index,
    data,
    scrollY,
    height,
    noOfItems,
    animated,
    categories = [],
}) => {

    const navigation = useNavigation();
    const category = categories.find((type) => type?.id === data?.id);
    const percentage = data?.percentage;

    const { inputRange, scaleRange, translateYRange } = ranges(index, height, noOfItems);

    const scale = inputRange?.length > 2 && inputRange?.length === scaleRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: scaleRange,
    })

    const translateY = inputRange?.length > 2 && inputRange?.length === translateYRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: translateYRange,
    })

    const handleOnPress = () => {
        navigation.navigate(Screens.SearchScreen, { category: data, })
    }

    return (
        <TouchableOpacity
            style={[styles.container,
            animated && scale && translateY && {
                opacity: scale,
                transform: [{ translateY }, { scale },],
            }]}
            activeOpacity={0.8}
            onPress={handleOnPress}
        >
            <View style={[styles.iconContainer, category?.color && { backgroundColor: category?.color }]}>
                <View style={[styles.iconCircle, category?.icon?.color && { backgroundColor: category?.icon?.color }]}>
                    {category && <CategoryIcon icon={{ ...category?.icon, color: category?.color, size: category?.icon?.size * 0.8, }} />}
                </View>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.topContainer}>
                    <Text style={styles.typeText} numberOfLines={1}>
                        {category?.name + ' '}
                        <Text style={styles.percentageText}>
                            ({percentage}%)
                        </Text>
                    </Text>
                    <Text style={[styles.valueText]} numberOfLines={1}>
                        {formateAmount(data?.amount || 0)}
                    </Text>
                </View>
                <View style={[styles.bottomContainer,]}>
                    {percentage > 0.1 && <View style={[styles.fill, { width: `${percentage || 0}%`, backgroundColor: data?.color }]} />}
                    {percentage < 99 && <View style={[styles.remain]} />}
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(CategoryCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
    },
    iconContainer: {
        backgroundColor: COLOR.GREEN,
        height: ResponsiveSizeWp(40),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(13),
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(3),
        justifyContent: 'space-evenly',
        gap: ResponsiveSizeWp(7),
    },
    topContainer: {
        gap: ResponsiveSizeWp(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    typeText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
    },
    valueText: {
        color: COLOR.LIGHTGREY_2,
        fontSize: ResponsiveSizeWp(13),
        fontFamily: FontFamily.Bold,
        flex: 1,
        textAlign: 'right',
    },
    percentageText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(10),
        fontFamily: FontFamily.Medium,
    },
    iconCircle: {
        backgroundColor: COLOR.WHITE,
        width: ResponsiveSizeWp(23),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomContainer: {
        width: '100%',
        height: ResponsiveSizeWp(4),
        marginTop: !iOS_Device && -ResponsiveSizeWp(5),
        alignItems: 'center',
        gap: ResponsiveSizeWp(3),
        flexDirection: 'row',
    },
    fill: {
        height: '100%',
        borderRadius: ResponsiveSizeWp(10),
    },
    remain: {
        height: '100%',
        flex: 1,
        borderRadius: ResponsiveSizeWp(10),
        backgroundColor: COLOR.GREY_2,
    },
})