import { Image, StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive'
import { FontFamily } from '../../../helpers/fonts';
import { COLOR } from '../../../helpers/colors';
import { WALLETS_TYPES } from '../../../helpers/helper';
import EditButton from './EditButton';
import LinearGradient from 'react-native-linear-gradient';
import { formateAmount } from '../../../helpers/helper-functions';

const InfoCard = ({
    data,
}) => {

    const name = data?.name;
    const balance = formateAmount(data?.balance ?? 0);
    const image = data?.icon;
    const type = WALLETS_TYPES.find((type) => type?.id === data?.type);

    return (
        <View style={styles.wrapper}>
            <LinearGradient
                colors={iOS_Device ? [type.bgColor50, COLOR.TRANSPARANT] : [type.bgColor50, COLOR.TRANSPARANT]}
                style={styles.gradient}
                useAngle
                angle={180}
            >
                <View style={[styles.container]}>
                    <View style={styles.contentContainer}>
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

                        <View style={{ flex: 1, height: '100%', justifyContent: 'center', }}>
                            <Text style={styles.walletTypeText} numberOfLines={1}>
                                {type?.name}
                            </Text>
                            <Text style={styles.nameText} numberOfLines={1} ellipsizeMode='middle'>
                                {name}
                            </Text>
                        </View>

                        <EditButton data={data} />
                    </View>
                    <View style={{ top: ResponsiveSizeWp(iOS_Device ? 20 : 15), }}>
                        <Text style={[styles.balance, { color: type?.bgColor }]} numberOfLines={1}>
                            {balance}
                        </Text>

                        <Text style={styles.messageText} numberOfLines={1}>
                            {type?.message}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </View>
    )
}

export default memo(InfoCard)

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
        alignItems: 'center',
        paddingHorizontal: ResponsiveSizeWp(20),
        marginBottom: iOS_Device ? 0 : ResponsiveSizeWp(15),
    },
    gradient: {
        width: '100%',
        borderTopLeftRadius: ResponsiveSizeWp(22),
        borderTopRightRadius: ResponsiveSizeWp(22),
    },
    container: {
        width: '100%',
        borderRadius: ResponsiveSizeWp(22),
        padding: ResponsiveSizeWp(15),
        paddingBottom: iOS_Device ? ResponsiveSizeWp(20) : 0,
        alignItems: 'center',
    },
    contentContainer: {
        width: '100%',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        height: ResponsiveSizeWp(50),
    },
    imageStyle: {
        height: '100%',
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
    },
    nameText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.Bold,
        marginTop: !iOS_Device && -ResponsiveSizeWp(4),
    },
    walletTypeText: {
        color: COLOR.WHITE_60,
        fontSize: ResponsiveSizeWp(12),
        fontFamily: FontFamily.SemiBold,
        marginBottom: iOS_Device && ResponsiveSizeWp(2),
    },
    initialStyle: {
        color: COLOR.WHITE,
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
    balance: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(27),
        fontFamily: FontFamily.Bold,
        textAlign: 'center',
    },
    messageText: {
        color: COLOR.WHITE_50,
        fontSize: ResponsiveSizeWp(11),
        fontFamily: FontFamily.Medium,
        marginTop: iOS_Device ? ResponsiveSizeWp(5) : -ResponsiveSizeWp(5),
        textAlign: 'center',
    },
})