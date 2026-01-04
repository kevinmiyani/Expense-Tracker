import { StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { FontFamily } from '../../../helpers/fonts'
import { formateAmount } from '../../../helpers/helper-functions'

const AmountText = memo(({
    title,
    amount = 0,
    op,
}) => {
    return (
        <View style={styles.amountContainer}>
            <Text style={styles.titleText} numberOfLines={1}>{title}</Text>
            <Text style={[styles.amountText, op === '+' && { color: COLOR.SECONDARY_LIGHT }, op === '-' && { color: COLOR.TOMETO_LIGHT },]} numberOfLines={1}>{op && `${op} `}{formateAmount(amount ?? 0)}</Text>
        </View>
    )
}
)
const WalletCard = ({
    data,
    transactionAmount = 0,
}) => {

    const color = data?.transactionOp === '+' ? COLOR.SECONDARY_LIGHT : data?.transactionOp === '-' ? COLOR.TOMETO_LIGHT : COLOR.GREY;
    const beforeBalance = data?.transactionOp === '+' ? data?.balance - transactionAmount : data?.transactionOp === '-' ? data?.balance + transactionAmount : null;

    return (
        <View style={[styles.container, color && { borderColor: color }]}>
            <Text style={styles.walletName}>
                {data?.name + ' '}
                <Text style={styles.walletType} numberOfLines={1}>({data?.type})</Text>
            </Text>

            {
                data?.transactionOp &&
                <AmountText
                    title={'Balance'}
                    amount={beforeBalance}
                />
            }

            <AmountText
                title={'Transaction'}
                amount={transactionAmount}
                op={data?.transactionOp}
            />

            {
                data?.transactionOp &&
                <>
                    <View style={styles.line} />

                    <AmountText
                        title={'Balance'}
                        amount={data?.balance}
                    />
                </>
            }
        </View>
    )
}

export default memo(WalletCard)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: ResponsiveSizeWp(18),
        backgroundColor: COLOR.GREY,
        padding: ResponsiveSizeWp(12),
        gap: iOS_Device ? ResponsiveSizeWp(5) : 0,
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.GREY,
        height: '100%',
    },
    walletName: {
        width: '100%',
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
        fontFamily: FontFamily.SemiBold,
        marginBottom: iOS_Device ? ResponsiveSizeWp(2) : ResponsiveSizeWp(5),
        lineHeight: ResponsiveSizeWp(16),
    },
    walletType: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(9),
        fontFamily: FontFamily.Medium,
        textTransform: 'capitalize',
    },
    amountContainer: {
        flexDirection: 'row',
        gap: ResponsiveSizeWp(5),
        width: '100%',
        alignItems: 'center',
    },
    titleText: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(11),
        fontFamily: FontFamily.Medium,
    },
    amountText: {
        color: COLOR.WHITE_60,
        fontSize: ResponsiveSizeWp(11),
        fontFamily: FontFamily.SemiBold,
        flex: 1,
        textAlign: 'right',
    },
    line: {
        width: '100%',
        height: ResponsiveSizeWp(1),
        backgroundColor: COLOR.WHITE_40,
        borderRadius: ResponsiveSizeWp(10),
        marginVertical: iOS_Device ? ResponsiveSizeWp(2) : ResponsiveSizeWp(5),
    }
})