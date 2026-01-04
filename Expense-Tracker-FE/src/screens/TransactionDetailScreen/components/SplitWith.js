import { StyleSheet } from 'react-native'
import React, { memo, useMemo } from 'react'
import { FontFamily } from '../../../helpers/fonts'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import SplitList from './SplitList'

const SplitWith = ({
    data = [],
    isExpense,
    disabled,
}) => {

    const dueData = useMemo(() => {
        const filteredData = data?.filter(info => info?.completed !== true) || [];
        const totalAmount = filteredData?.reduce((total, item) => total + (parseInt(item?.amount) || 0), 0);
        const message = isExpense ? `People Who Still Need to Pay You` : `People I Still Need to Pay`;
        return {
            data: filteredData,
            title: message,
            totalAmount: totalAmount,
            total: filteredData?.length,
            color: isExpense ? COLOR.SECONDARY_LIGHT : COLOR.TOMETO_LIGHT,
        }
    }, [data, isExpense])

    const completedData = useMemo(() => {
        const filteredData = data?.filter(info => info?.completed === true) || [];
        const totalAmount = filteredData?.reduce((total, item) => total + (parseInt(item?.amount) || 0), 0);
        const message = isExpense ? `People Who Have Paid You` : `People I Have Paid`;
        return {
            data: filteredData,
            title: message,
            totalAmount: totalAmount,
            total: filteredData?.length,
            color: COLOR.LIGHTGREY,
        }
    }, [data, isExpense])

    return (
        <>
            {completedData?.data?.length > 0 && <SplitList data={completedData} isExpense={isExpense} disabled={disabled} />}
            {dueData?.data?.length > 0 && <SplitList data={dueData} isExpense={isExpense} disabled={disabled} />}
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
        gap: ResponsiveSizeWp(10),
    }
})