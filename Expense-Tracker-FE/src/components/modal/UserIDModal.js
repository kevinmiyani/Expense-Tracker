import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useRef } from 'react'
import QRCode from 'react-native-qrcode-svg';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Share from 'react-native-share';
import ViewShot from 'react-native-view-shot';
import Feather from 'react-native-vector-icons/Feather';
import { COLOR } from '../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp, screenHeight, screenWidth } from '../../helpers/responsive';
import { FontFamily } from '../../helpers/fonts';
import { SHARE_BASE_URL } from '../../api/utils';
import { useClipboard } from '../../hooks/ui/useClipboard';

const qrWidth = screenWidth * 0.55;

const UserIDModal = ({
    data,
    visible,
    onDismiss = () => { },
}) => {
    const { copyText } = useClipboard();
    const _container = useRef();

    const image = data?.image;
    const id = data?.uniqueId;
    const qrUrl = `${SHARE_BASE_URL}/u-${id}`;

    const handleSharePress = useCallback(() => {
        _container?.current?.capture({
            format: "png",
            quality: 1,
        }).then(
            async (uri) => {
                const shareMessage = `Hey 👋,\nI'm using *Expense Tracker* to easily manage and split expenses 💸.\n\nScan this QR code or tap the link below to add me as a friend:\n${qrUrl}`;
                await Share.open({
                    url: uri,
                    message: shareMessage,
                    title: `${data?.name} - Expense Tracker`,
                    subject: "Expense Tracker Invite", // used by email clients
                }).catch(console.log);
            },
            (error) => {
                console.log("Oops, snapshot failed", error);
            }
        )
    }, [qrUrl, data?.name])

    const handleCopyPress = useCallback(() => {
        copyText(id);
    }, [id])

    return (
        <Modal
            animationType='fade'
            transparent
            visible={visible}
            statusBarTranslucent
            onRequestClose={onDismiss}
        >
            <View style={styles.viewWrapper}>
                <TouchableOpacity style={styles.dismissOverlay} onPress={onDismiss} />
                <View style={styles.wrapper}>
                    <ViewShot
                        ref={_container}
                        style={[styles.container, styles.contentContainer]}
                    >
                        <Text style={styles.idText} numberOfLines={1}>
                            {id}
                        </Text>

                        <View style={styles.qrContainer}>
                            <QRCode
                                value={qrUrl}
                                logo={{ uri: image }}
                                logoBorderRadius={ResponsiveSizeWp(40)}
                                logoBackgroundColor={COLOR.WHITE}
                                size={qrWidth}
                                backgroundColor={COLOR.TRANSPARANT}
                                color={COLOR.PRIMARY}
                            />
                        </View>
                    </ViewShot>
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleCopyPress}
                        >
                            <MaterialIcons
                                name='content-copy'
                                size={ResponsiveSizeWp(18)}
                                color={COLOR.WHITE}
                            />

                            <Text style={styles.buttonText} numberOfLines={1}>
                                {`Copy`}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleSharePress}
                        >
                            <Feather
                                name='share'
                                size={ResponsiveSizeWp(20)}
                                color={COLOR.WHITE}
                            />

                            <Text style={styles.buttonText} numberOfLines={1}>
                                {`Share`}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default memo(UserIDModal)

const styles = StyleSheet.create({
    viewWrapper: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLOR.BLACK_30,
    },
    dismissOverlay: {
        position: 'absolute',
        top: -screenHeight,
        bottom: -screenHeight,
        left: -screenWidth,
        right: -screenWidth,
    },
    wrapper: {
        zIndex: 10,
        width: qrWidth + ResponsiveSizeWp(90),
        gap: ResponsiveSizeWp(15),
    },
    container: {
        alignItems: "center",
        borderRadius: ResponsiveSizeWp(25),
        padding: ResponsiveSizeWp(25),
        backgroundColor: COLOR.PRIMARY,
        gap: ResponsiveSizeWp(10),
    },
    qrContainer: {
        padding: ResponsiveSizeWp(15),
        backgroundColor: COLOR.WHITE,
        borderRadius: ResponsiveSizeWp(15),
        borderWidth: ResponsiveSizeWp(5),
        borderColor: COLOR.GREY_2,
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ResponsiveSizeWp(15),
        width: '100%',
    },
    idText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(15),
        color: COLOR.LIGHTGREY_2,
        textAlign: 'center',
        marginBottom: iOS_Device ? 0 : -ResponsiveSizeWp(5),
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
        height: ResponsiveSizeWp(40),
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(5),
    },
    buttonText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
    },
})