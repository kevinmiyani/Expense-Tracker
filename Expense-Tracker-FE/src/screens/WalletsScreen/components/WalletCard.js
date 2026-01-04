import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { FontFamily } from '../../../helpers/fonts';
import { COLOR } from '../../../helpers/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { Screens } from '../../../navigation/helper';
import { WALLETS_TYPES } from '../../../helpers/helper';
import { formateAmount } from '../../../helpers/helper-functions';

const WalletCard = ({
    data,
}) => {

    const navigation = useNavigation();

    const name = data?.name;
    const balance = formateAmount(data?.balance ?? 0);
    const image = data?.icon;
    const type = WALLETS_TYPES.find((type) => type?.id === data?.type);
    const extraInfo = data?.type !== WALLETS_TYPES[0].id && `(${type?.name})`;

    const handleWalletPress = useCallback(() => { navigation.navigate(Screens.WalletInfoScreen, { data }) }, [data])

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={1}
            onPress={handleWalletPress}
        >
            {
                image?.startsWith('http') ?
                    <Image
                        source={{ uri: image }}
                        style={styles.imageStyle}
                        resizeMode='cover'
                    />
                    :
                    <View style={[styles.imageStyle, { backgroundColor: type?.bgColor, }]}>
                        <View style={[styles.initialContainer, { backgroundColor: type?.color }]}>
                            <Text style={[styles.initialStyle, { color: type?.bgColor }]}>{name?.toString()?.charAt(0)}</Text>
                        </View>
                    </View>
            }

            <View style={styles.contentContainer}>
                <Text style={styles.nameText} numberOfLines={1}>{name}</Text>
                <Text style={styles.balance} numberOfLines={1}>
                    {balance + ' '}
                    {
                        extraInfo &&
                        <Text style={{ fontFamily: FontFamily.Medium, fontSize: ResponsiveSizeWp(10), }}>
                            {extraInfo}
                        </Text>
                    }
                </Text>
            </View>

            <Ionicons
                name='chevron-forward-outline'
                size={ResponsiveSizeWp(25)}
                color={COLOR.WHITE}
            />
        </TouchableOpacity>
    )
}

export default memo(WalletCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: ResponsiveSizeWp(50),
        alignItems: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
    },
    imageStyle: {
        height: '100%',
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(4),
    },
    nameText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.Medium,
    },
    balance: {
        color: COLOR.WHITE_40,
        fontSize: ResponsiveSizeWp(15),
        fontFamily: FontFamily.Medium,
        marginTop: !iOS_Device && -ResponsiveSizeWp(3),
    },
    initialStyle: {
        color: COLOR.SECONDARY,
        fontSize: ResponsiveSizeWp(18),
        fontFamily: FontFamily.Bold,
        textTransform: 'uppercase',
    },
    initialContainer: {
        width: ResponsiveSizeWp(28),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
})