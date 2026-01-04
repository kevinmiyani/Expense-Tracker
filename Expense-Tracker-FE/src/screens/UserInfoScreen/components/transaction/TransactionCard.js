import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import moment from 'moment';
import { useNavigation } from '@react-navigation/native'
import VectorIcons from '../../../../helpers/vector-icons';
import { CREATED_AT_DISPLAY_FORMAT, DATE_DISPLAY_FORMAT, EXPENSE_CATEGORIES, INCOME_CATEGORIES, TRANSACTION_MODES, TRANSACTION_TYPES } from '../../../../helpers/helper';
import { COLOR } from '../../../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp } from '../../../../helpers/responsive';
import { FontFamily } from '../../../../helpers/fonts';
import { CategoryIcon } from '../../../../assets/assets';
import { Screens } from '../../../../navigation/helper';
import { useAnimationRange } from '../../../../hooks/ui/useAnimationRange';
import { formateAmount, showToast } from '../../../../helpers/helper-functions';
import { getFromReducer, reducers } from '../../../../redux/helper';

const TransactionCard = ({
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
    const isSelf = data?.type === TRANSACTION_TYPES[2].id;
    const type = TRANSACTION_TYPES.find((type) => type.id === data?.type)?.name;
    const expenseCategory = EXPENSE_CATEGORIES.find((type) => type?.id === data?.expenseCategory);
    const incomeCategory = !isExpense && !isSelf && INCOME_CATEGORIES.find((type) => type?.id === data?.incomeCategory);
    const formattedAmount = `${isSelf ? '' : isExpense ? '-' : '+'} ${formateAmount(data?.amount)}`;
    const formattedDate = data?.date && moment(new Date(data?.date)).format(DATE_DISPLAY_FORMAT);;
    const formattedCreatedAt = data?.createdAt && moment(new Date(data?.createdAt)).format(CREATED_AT_DISPLAY_FORMAT);;
    const actionAllowed = isSelf ? (data?.walletInfo?.transactionOp && data?.fromWalletInfo?.transactionOp) : data?.walletInfo?.transactionOp;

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
        if (data?.user?._id === currentUser) {
            navigation.navigate(Screens.TransactionDetailScreen, {
                data: {
                    ...data,
                    isExpense,
                    isSelf,
                    transType: type,
                    expenseCategory,
                    incomeCategory,
                    formattedAmount,
                    formattedDate,
                    formattedCreatedAt,
                    actionAllowed,
                    allActionDisable: true,
                },
            })
        } else {
            showToast(`You don't have permission to access this transaction.`);
        }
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
                    isSelf && { backgroundColor: COLOR.LIGHTGREY, },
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
                        isSelf ?
                            <VectorIcons.FontAwesome6
                                name='repeat'
                                size={ResponsiveSizeWp(12)}
                                color={COLOR.LIGHTGREY}
                            />
                            :
                            expenseCategory?.icon
                                ?
                                <CategoryIcon icon={{ ...expenseCategory?.icon, color: expenseCategory?.color }} />
                                :
                                incomeCategory?.icon ?
                                    <CategoryIcon icon={{ ...incomeCategory?.icon, color: incomeCategory?.color }} />
                                    :
                                    <VectorIcons.FontAwesome5
                                        name='rupee-sign'
                                        size={ResponsiveSizeWp(12)}
                                        color={COLOR.GREEN}
                                    />
                    }
                </View>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.topContainer}>
                    <Text style={styles.typeText} numberOfLines={1}>{isExpense ? expenseCategory?.name : incomeCategory?.name ?? type}</Text>
                    <Text style={[styles.amountText, isExpense && { color: COLOR.TOMETO_LIGHT }, isSelf && { color: COLOR.LIGHTGREY_2 }]} numberOfLines={1}>{formattedAmount}</Text>
                </View>
                <View style={styles.bottomContainer}>
                    <Text style={styles.descText} numberOfLines={1}>{`By `}{data?.user?.name}</Text>
                    {formattedDate && <Text style={styles.dateText} numberOfLines={1}>{formattedDate}</Text>}
                </View>
            </View>

            {
                data?.mode === TRANSACTION_MODES[1].id &&
                <View style={styles.labelWrapper}>
                    <View style={styles.labelContainer}>
                        <Text style={styles.labelText} numberOfLines={1}>
                            {`Split`}
                        </Text>
                    </View>
                </View>
            }
        </TouchableOpacity>
    )
}

export default memo(TransactionCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        alignItems: 'center',
        overflow: 'hidden',
    },
    iconContainer: {
        backgroundColor: COLOR.GREEN,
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
    labelWrapper: {
        position: 'absolute',
        zIndex: 10,
        backgroundColor: COLOR.GREY,
        width: ResponsiveSizeWp(60),
        height: ResponsiveSizeWp(15),
        transform: [{ rotate: '-45deg' }],
        top: ResponsiveSizeWp(8),
        left: -ResponsiveSizeWp(15),
        paddingBottom: ResponsiveSizeWp(2),
    },
    labelContainer: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLOR.SPLITLABEL,
    },
    labelText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(10),
    },
})