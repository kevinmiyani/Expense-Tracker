import { StyleSheet, View } from 'react-native'
import React, { memo, useMemo } from 'react'
import { FontFamily } from '../../../helpers/fonts'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import SplitList from './SplitList'
import { getFromReducer, reducers } from '../../../redux/helper'
import User from './User'
import VectorIcons from '../../../helpers/vector-icons'
import MaskedView from '@react-native-masked-view/masked-view'
import LinearGradient from 'react-native-linear-gradient'

const SplitWith = ({
    data = [],
    isExpense,
    from,
    to,
    amount,
    disabled,
}) => {
    const currentUserId = getFromReducer(reducers.UserDataReducer)?._id;
    const currentUser = { ...(data?.find(info => info?._id === to) || {}) };

    const fromUser = data?.find(info => info?._id === from);

    const otherSplits = useMemo(() => {
        const filteredData = data?.filter(info => info?.completed !== true && info?._id !== to && info?._id !== from) || [];
        const totalAmount = filteredData?.reduce((total, item) => total + (parseInt(item?.amount) || 0), 0);
        const message = isExpense ? `People Need to Pay ${fromUser?.name}` : `People ${fromUser?.name} Need to Pay`;
        return {
            data: filteredData,
            title: message,
            totalAmount: totalAmount,
            total: filteredData?.length,
        }
    }, [data, isExpense, fromUser, currentUser, from, currentUserId])

    if (to === currentUserId) currentUser['name'] = 'You';
    if (from === currentUserId) fromUser['name'] = 'You';

    return (
        <>
            <View style={styles.container}>
                <User
                    data={isExpense ? currentUser : fromUser}
                    color={COLOR.TOMETO_LIGHT}
                    sign={'-'}
                    amount={amount}
                    disabled={disabled}
                />

                <MaskedView maskElement={
                    <VectorIcons.FontAwesome6
                        name={'arrow-right-long'}
                        color={COLOR.GREY_2}
                        size={ResponsiveSizeWp(18)}
                    />
                }>
                    <LinearGradient
                        useAngle
                        angle={90}
                        colors={[COLOR.TOMETO_LIGHT, COLOR.SECONDARY_LIGHT]}
                    >
                        <VectorIcons.FontAwesome6
                            name={'arrow-right-long'}
                            color={COLOR.TRANSPARANT}
                            size={ResponsiveSizeWp(18)}
                        />
                    </LinearGradient>
                </MaskedView>

                <User
                    data={isExpense ? fromUser : currentUser}
                    color={COLOR.SECONDARY_LIGHT}
                    sign={'+'}
                    amount={amount}
                    disabled={disabled}
                />
            </View>
            {otherSplits?.data?.length > 0 && <SplitList data={otherSplits} isExpense={isExpense} disabled={disabled} />}
        </>
    )
}

export default memo(SplitWith)

const styles = StyleSheet.create({
    titleText: {
        width: '100%',
        textAlign: 'center',
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
        marginTop: iOS_Device ? ResponsiveSizeWp(10) : 0,
        marginBottom: iOS_Device ? 0 : -ResponsiveSizeWp(5),
    },
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(5),
        flexDirection: 'row',
        alignItems: 'center',
    },
    lineContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
})