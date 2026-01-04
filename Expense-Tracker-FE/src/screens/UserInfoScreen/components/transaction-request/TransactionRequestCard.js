import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import moment from 'moment';
import { CREATED_AT_DISPLAY_FORMAT, DATE_DISPLAY_FORMAT, EXPENSE_CATEGORIES, INCOME_CATEGORIES, SPLIT, TRANSACTION_TYPES } from '../../../../helpers/helper';
import { COLOR } from '../../../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp } from '../../../../helpers/responsive';
import { FontFamily } from '../../../../helpers/fonts';
import { CategoryIcon } from '../../../../assets/assets';
import { useAnimationRange } from '../../../../hooks/ui/useAnimationRange';
import { useNavigation } from '@react-navigation/native';
import { Screens } from '../../../../navigation/helper';
import { formateAmount } from '../../../../helpers/helper-functions';
import { getFromReducer, reducers } from '../../../../redux/helper';

const TransactionRequestCard = ({
    index,
    data,
    scrollY,
    height,
    noOfItems,
    animated,
}) => {

    const navigation = useNavigation();
    const currentUser = getFromReducer(reducers.UserDataReducer)?._id;

    const isExpense = data?.type === TRANSACTION_TYPES[0].id;
    const type = TRANSACTION_TYPES.find((type) => type.id === data?.type)?.name;
    const expenseCategory = EXPENSE_CATEGORIES.find((type) => type?.id === data?.expenseCategory);
    const incomeCategory = !isExpense && INCOME_CATEGORIES.find((type) => type?.id === data?.incomeCategory);
    const formattedAmount = data?.requestFrom?._id === currentUser ?
        `${isExpense ? '+' : '-'} ${formateAmount(data?.amount)}` :
        `${isExpense ? '-' : '+'} ${formateAmount(data?.amount)}`;
    const formattedDate = data?.date && moment(new Date(data?.date)).format(DATE_DISPLAY_FORMAT);;
    const formattedCreatedAt = data?.createdAt && moment(new Date(data?.createdAt)).format(CREATED_AT_DISPLAY_FORMAT);;
    const message = data?.requestFrom?._id === currentUser ? data?.desc : isExpense ? `Due to ${data?.from?.toString()?.trim()}` : `Due from ${data?.from?.toString()?.trim()}`;
    const title = (isExpense ? expenseCategory?.name : incomeCategory?.name) || `Split Settlement`;

    const { inputRange, scaleRange, translateYRange } = useAnimationRange(index, height, noOfItems);

    const scale = inputRange?.length > 2 && inputRange?.length === scaleRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: scaleRange,
    })

    const translateY = inputRange?.length > 2 && inputRange?.length === translateYRange?.length && scrollY && scrollY?.interpolate({
        inputRange: inputRange,
        outputRange: translateYRange,
    })

    const handleOnPress = () => {
        navigation.navigate(Screens.ManageTransactionRequestScreen, {
            data: {
                ...data,
                isExpense,
                transType: type,
                expenseCategory,
                incomeCategory,
                formattedAmount,
                formattedDate,
                formattedCreatedAt,
                message,
                splitWith: data?.transaction?.splitWith,
                title,
                userActionDisable: true,
                allActionDisable: data?.requestFrom?._id === currentUser,
                toName: data?.transaction?.splitWith?.find(info => info?._id === data?.requestTo)?.name,
            },
        })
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
            <View
                style={[
                    styles.iconContainer,
                    expenseCategory?.color && { backgroundColor: expenseCategory?.color },
                    incomeCategory?.color && { backgroundColor: incomeCategory?.color },
                ]}
            >
                <View
                    style={[
                        styles.iconCircle,
                        expenseCategory?.icon?.color && { backgroundColor: expenseCategory?.icon?.color },
                        incomeCategory?.icon?.color && { backgroundColor: incomeCategory?.icon?.color },
                    ]}
                >
                    {
                        expenseCategory?.icon
                            ?
                            <CategoryIcon icon={{ ...expenseCategory?.icon, color: expenseCategory?.color }} />
                            :
                            incomeCategory?.icon ?
                                <CategoryIcon icon={{ ...incomeCategory?.icon, color: incomeCategory?.color }} />
                                :
                                <CategoryIcon icon={{ ...SPLIT?.icon, color: SPLIT?.color }} />
                    }
                </View>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.topContainer}>
                    <Text style={styles.typeText} numberOfLines={1}>{title}</Text>
                    <Text style={[styles.amountText, formattedAmount?.startsWith('-') && { color: COLOR.TOMETO_LIGHT }]} numberOfLines={1}>{formattedAmount}</Text>
                </View>
                <View style={styles.bottomContainer}>
                    <Text style={styles.descText} numberOfLines={1}>{`By `}{data?.requestFrom?.name}</Text>
                    {formattedDate && <Text style={styles.dateText} numberOfLines={1}>{formattedDate}</Text>}
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(TransactionRequestCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        alignItems: 'center',
    },
    iconContainer: {
        backgroundColor: SPLIT?.color,
        height: ResponsiveSizeWp(45),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(13),
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(3),
    },
    topContainer: {
        gap: ResponsiveSizeWp(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    typeText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
    },
    descText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(13),
        fontFamily: FontFamily.Medium,
        flex: 1,
    },
    bottomContainer: {
        gap: ResponsiveSizeWp(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: !iOS_Device && -ResponsiveSizeWp(4),
    },
    amountText: {
        color: COLOR.SECONDARY_LIGHT,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.SemiBold,
        flex: 1,
        textAlign: 'right',
    },
    dateText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(13),
        fontFamily: FontFamily.Medium,
    },
    iconCircle: {
        backgroundColor: COLOR.WHITE,
        width: ResponsiveSizeWp(25),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
})