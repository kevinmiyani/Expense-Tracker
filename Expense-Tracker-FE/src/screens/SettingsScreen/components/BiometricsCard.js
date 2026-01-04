import { Image, StyleSheet, Text, View } from 'react-native'
import React, { memo, useCallback } from 'react'
import { COLOR } from '../../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../../helpers/responsive';
import { FontFamily } from '../../../helpers/fonts';
import { useBiometrics } from '../../../hooks/security/useBiometrics';
import ToggleButton from '../../../components/buttons/ToggleButton';
import { getFromReducer, reducers } from '../../../redux/helper';
import { useDispatch } from 'react-redux';
import { setBiometricsInRedux } from '../../../redux/Biometrics/BiometricsAction';

const iconColor = '#0D47A1';

const BiometricsCard = ({
}) => {
    const { icon, showPrompt, type } = useBiometrics();
    const dispatch = useDispatch();
    const biometrics = getFromReducer(reducers.BiometricsReducer);

    const handleToggleButtonPress = useCallback(async (value) => {
        if (value) {
            showPrompt({
                message: 'Enable Biometric Security',
                onSuccess: () => { dispatch(setBiometricsInRedux(true)) },
                loop: false,
            })
        } else {
            dispatch(setBiometricsInRedux(false))
        }
    }, [])

    return (
        (icon && type) ?
            <View style={styles.container}>
                <View style={[styles.imageStyle, { backgroundColor: iconColor, }]}>
                    <View style={[styles.initialContainer]}>
                        <Image
                            source={icon}
                            style={styles.icon}
                            resizeMode='contain'
                        />
                    </View>
                </View>

                <View style={styles.contentContainer}>
                    <Text style={styles.titleText} numberOfLines={1}>{`Biometric Security`}</Text>
                </View>

                <ToggleButton
                    value={biometrics}
                    onPress={handleToggleButtonPress}
                />
            </View>
            :
            <></>
    )
}

export default memo(BiometricsCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: ResponsiveSizeWp(45),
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
        overflow: 'hidden',
    },
    contentContainer: {
        flex: 1,
        gap: iOS_Device && ResponsiveSizeWp(4),
    },
    titleText: {
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(16),
        fontFamily: FontFamily.Medium,
    },
    initialContainer: {
        width: ResponsiveSizeWp(25),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(40),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLOR.WHITE,
    },
    icon: {
        height: ResponsiveSizeWp(14),
        aspectRatio: 1 / 1,
        tintColor: iconColor,
    },
})