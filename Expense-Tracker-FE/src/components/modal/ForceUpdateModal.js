import { Image, Linking, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import DeviceInfo from 'react-native-device-info'
import { appForceUpdateAPI } from '../../api/utils'
import { parseApiResponse } from '../../api/helper'
import { APP_ICON } from '../../assets/assets'

const ForceUpdateModal = () => {
    const [visible, setVisibility] = useState(false);
    const [data, setData] = useState({});

    const handleUpdateNowPress = useCallback(() => {
        if (data?.updateLink && Linking.canOpenURL(data?.updateLink)) Linking.openURL(data?.updateLink);
    }, [data?.updateLink])

    useEffect(() => {
        getVersionInfo();
    }, [])

    const getVersionInfo = async () => {
        try {
            const body = {
                os: Platform.OS,
                currentVersion: DeviceInfo.getVersion(),
            }
            const res = await appForceUpdateAPI(body);
            const { isValidApiResponse, apiResponseData } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) {
                setData(apiResponseData);
                setVisibility(true);
            }
        } catch (error) {
            console.log('getVersionInfo: ', error);
        }
    }

    return (
        <Modal
            animationType='fade'
            transparent
            visible={visible}
            statusBarTranslucent
        >
            <View style={styles.viewWrapper}>
                <View style={styles.container}>
                    <Image
                        source={APP_ICON}
                        style={styles.iconContainer}
                        resizeMode='cover'
                    />

                    <Text style={styles.titleText}>
                        {data?.title}
                    </Text>
                    <Text style={styles.descText}>
                        {data?.message}
                    </Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleUpdateNowPress}
                    >
                        <Text style={styles.buttonText}>
                            Update Now
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.line} />

                    <Text style={[styles.descText, { fontSize: ResponsiveSizeWp(12), lineHeight: ResponsiveSizeWp(15), maxWidth: '80%', }]}>
                        Update now for a seamless experience and smarter financial future.
                    </Text>
                </View>
            </View>
        </Modal>
    )
}

export default memo(ForceUpdateModal)

const styles = StyleSheet.create({
    viewWrapper: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLOR.BLACK_30,
        paddingHorizontal: ResponsiveSizeWp(30),
    },
    container: {
        width: '100%',
        alignItems: "center",
        borderRadius: ResponsiveSizeWp(18),
        padding: ResponsiveSizeWp(25),
        backgroundColor: COLOR.GREY_3,
        elevation: 5,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        gap: ResponsiveSizeWp(10),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(20),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(24),
    },
    descText: {
        color: COLOR.WHITE_50,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(24),
    },
    button: {
        minWidth: '60%',
        height: ResponsiveSizeWp(40),
        backgroundColor: COLOR.SECONDARY_LIGHT,
        borderRadius: ResponsiveSizeWp(20),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ResponsiveSizeWp(10),
        marginBottom: ResponsiveSizeWp(5),
        paddingHorizontal: ResponsiveSizeWp(50),
    },
    buttonText: {
        color: COLOR.BLACK,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(15),
    },
    iconContainer: {
        height: ResponsiveSizeWp(70),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(10),
        backgroundColor: COLOR.SECONDARY_30,
        marginVertical: ResponsiveSizeWp(10),
        justifyContent: 'center',
        alignItems: 'center',
    },
    line: {
        width: '100%',
        height: ResponsiveSizeWp(1),
        backgroundColor: COLOR.LIGHTGREY,
        borderRadius: ResponsiveSizeWp(10),
        marginBottom: ResponsiveSizeWp(5),
    }
})