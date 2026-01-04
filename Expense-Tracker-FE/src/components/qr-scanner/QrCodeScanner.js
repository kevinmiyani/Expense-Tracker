import { ActivityIndicator, Animated, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useRef } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { COLOR } from '../../helpers/colors'
import { Camera, useCameraDevice, useCameraPermission, useCodeScanner } from 'react-native-vision-camera';
import AnimatedIcon from '../AnimatedIcon';
import VectorIcons from '../../helpers/vector-icons';
import { openSettings } from 'react-native-permissions';
import { FontFamily } from '../../helpers/fonts';

const borderWidth = ResponsiveSizeWp(3);

const ScannerContainer = memo(({ searching, children, }) => {

    const animation = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animate = Animated.loop(
            Animated.sequence([
                Animated.timing(animation, {
                    toValue: 1,
                    duration: 750,
                    useNativeDriver: true,
                }),
                Animated.timing(animation, {
                    toValue: 0,
                    duration: 750,
                    useNativeDriver: true,
                }),
            ])
        )

        animate?.start();

        return () => { animate?.stop(); }
    }, [])

    const scale = animation?.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.9],
    })

    return (
        <View style={styles.wrapper}>
            <Animated.View style={[styles.container, searching === true && { borderColor: COLOR.SECONDARY_LIGHT }, {
                transform: [{
                    scale: animation?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.04],
                    })
                }]
            }]}>
                <Animated.View style={[styles.verticalView, { transform: [{ scaleY: scale }] }]} />
                <Animated.View style={[styles.horizontalView, { transform: [{ scaleX: scale }] }]} />
            </Animated.View>
            {children}
        </View>
    )
})

const QrCodeScanner = ({
    active,
    searching,
    onScanSuccess = () => { },
}) => {
    const device = useCameraDevice('back');

    const cameraRef = useRef(null);

    const { hasPermission, requestPermission } = useCameraPermission();

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasPermission) requestPermission();
        }, 300);

        return () => { clearTimeout(timer) }
    }, [hasPermission])

    const codeScanner = useCodeScanner({
        codeTypes: ['qr'],
        onCodeScanned: (codes) => {
            const value = codes[0]?.value;
            if (value) onScanSuccess(value);
        },
    })

    const handlePermission = useCallback(() => {
        openSettings().catch(() => Linking.openSettings());
    }, [])

    if (searching) {
        return (
            <ScannerContainer searching={searching}>
                <ActivityIndicator color={COLOR.SECONDARY_LIGHT} size='small' />
            </ScannerContainer>
        )
    }

    if (!hasPermission) {
        return (
            <ScannerContainer>
                <AnimatedIcon size={ResponsiveSizeWp(60)}>
                    <VectorIcons.Entypo
                        name={`camera`}
                        size={ResponsiveSizeWp(22)}
                        color={COLOR.SECONDARY_LIGHT}
                    />
                </AnimatedIcon>
                <Text style={styles.permissionDesc}>
                    {`Camera access denied. Please grant permission to scan QR codes.`}
                </Text>
                <TouchableOpacity style={styles.permissionButton} onPress={handlePermission}>
                    <Text style={styles.permissionButtonText}>{`Grant Permission`}</Text>
                </TouchableOpacity>
            </ScannerContainer>
        )
    }

    if (device == null || active === false) {
        return (
            <ScannerContainer>
                <AnimatedIcon size={ResponsiveSizeWp(60)}>
                    <VectorIcons.Entypo
                        name={`camera`}
                        size={ResponsiveSizeWp(22)}
                        color={COLOR.SECONDARY_LIGHT}
                    />
                </AnimatedIcon>
            </ScannerContainer>
        )
    }

    return (
        <ScannerContainer>
            <View style={styles.cameraView}>
                {
                    active &&
                    <Camera
                        ref={cameraRef}
                        style={styles.cameraView}
                        device={device}
                        isActive={true}
                        codeScanner={codeScanner}
                    />
                }
            </View>
        </ScannerContainer>
    )
}

export default memo(QrCodeScanner)

const styles = StyleSheet.create({
    wrapper: {
        width: '85%',
        aspectRatio: 1 / 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: ResponsiveSizeWp(10),
        marginVertical: ResponsiveSizeWp(5),
    },
    container: {
        borderRadius: ResponsiveSizeWp(20),
        borderWidth: borderWidth,
        borderColor: COLOR.GREY_2,
        justifyContent: 'center',
        alignItems: 'center',
        padding: ResponsiveSizeWp(10),
        backgroundColor: COLOR.GREY_3,
        position: 'absolute',
        top: -ResponsiveSizeWp(5),
        left: -ResponsiveSizeWp(5),
        right: -ResponsiveSizeWp(5),
        bottom: -ResponsiveSizeWp(5),
    },
    cameraView: {
        zIndex: 100,
        aspectRatio: 1 / 1,
        width: '100%',
        borderRadius: ResponsiveSizeWp(12),
        overflow: 'hidden',
    },
    verticalView: {
        position: 'absolute',
        height: '70%',
        left: -(borderWidth + ResponsiveSizeWp(2)),
        right: -(borderWidth + ResponsiveSizeWp(2)),
        backgroundColor: COLOR.GREY_3,
    },
    horizontalView: {
        position: 'absolute',
        position: 'absolute',
        top: -(borderWidth + ResponsiveSizeWp(2)),
        bottom: -(borderWidth + ResponsiveSizeWp(2)),
        width: '70%',
        backgroundColor: COLOR.GREY_3,
    },
    permissionDesc: {
        textAlign: 'center',
        marginVertical: iOS_Device ? ResponsiveSizeWp(5) : ResponsiveSizeWp(3),
        color: COLOR.LIGHTGREY,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(11),
        lineHeight: ResponsiveSizeWp(16),
    },
    permissionButton: {
        paddingHorizontal: ResponsiveSizeWp(15),
        backgroundColor: COLOR.SECONDARY,
        borderRadius: ResponsiveSizeWp(12),
        height: ResponsiveSizeWp(30),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ResponsiveSizeWp(10),
    },
    permissionButtonText: {
        color: COLOR.PRIMARY,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(11),
    },
})