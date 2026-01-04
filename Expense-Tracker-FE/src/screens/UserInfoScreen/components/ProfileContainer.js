import { Image, StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import UserIDView from './UserIDView';
import FriendButton from './FriendButton';
import { formateAmount } from '../../../helpers/helper-functions';

const validAmount = (amount) => typeof amount === 'number' && parseInt(amount) > 0;

const ProfileContainer = ({
    data,
}) => {
    const message = validAmount(data?.payables) ? `You owe` : validAmount(data?.receivables) ? `Owed to you` : `No dues with ${data?.name}`;
    const amount = data?.payables || data?.receivables || 0;
    return (
        <>
            <View style={styles.container}>
                <Image
                    source={{ uri: data?.image }}
                    style={styles.imageStyle}
                    resizeMode='cover'
                />
                <View style={styles.infoContainer}>
                    <Text style={styles.nameText} numberOfLines={1}>
                        {data?.name}
                    </Text>
                    <Text style={styles.emailText} numberOfLines={1} ellipsizeMode='middle'>
                        {data?.email}
                    </Text>
                    {
                        message !== '' &&
                        <Text style={styles.balanceText} numberOfLines={1}>
                            {message}
                            {
                                amount > 0 &&
                                <Text style={[
                                    styles.boldBalanceText,
                                    validAmount(data?.payables) && { color: COLOR.TOMETO_LIGHT },
                                    validAmount(data?.receivables) && { color: COLOR.SECONDARY_LIGHT },
                                ]}>
                                    {` ${formateAmount(amount)} `}
                                </Text>
                            }
                            {amount > 0 ? `overall` : ``}
                        </Text>
                    }
                </View>
            </View>
            <View style={styles.buttonContainer}>
                <UserIDView data={data} />
                <FriendButton data={data} />
            </View>
        </>
    )
}

export default memo(ProfileContainer)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(15),
    },
    imageStyle: {
        height: ResponsiveSizeWp(80),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(80),
        overflow: 'hidden',
        borderWidth: ResponsiveSizeWp(1.5),
        borderColor: COLOR.WHITE,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    nameText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(20),
        color: COLOR.WHITE,
        width: '100%',
    },
    emailText: {
        width: '100%',
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(13),
        color: COLOR.LIGHTGREY,
        marginTop: iOS_Device ? ResponsiveSizeWp(3) : -ResponsiveSizeWp(4),
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(10),
        flexWrap: 'wrap',
        marginTop: -ResponsiveSizeWp(5),
    },
    balanceText: {
        width: '100%',
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(13),
        color: COLOR.WHITE_40,
        marginTop: iOS_Device ? ResponsiveSizeWp(10) : ResponsiveSizeWp(5),
    },
    boldBalanceText: {
        fontFamily: FontFamily.SemiBold,
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(16),
    },
})