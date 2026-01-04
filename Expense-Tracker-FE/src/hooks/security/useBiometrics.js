import { useEffect, useState } from 'react'
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import { FACE_ID_ICON, TOUCH_ID_ICON } from '../../assets/assets';

const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true })

export const useBiometrics = () => {
    const [type, setType] = useState('');
    const [icon, setIcon] = useState({ icon: '', name: '' });

    useEffect(() => {
        rnBiometrics
            .isSensorAvailable()
            .then((resultObject) => {
                const { available, biometryType } = resultObject
                if (available) setType(biometryType);
            })
    }, [])

    useEffect(() => {
        if (type) {
            if (type === BiometryTypes.FaceID) {
                setIcon(FACE_ID_ICON);
            } else {
                setIcon(TOUCH_ID_ICON);
            }
        }
    }, [type])

    const showPrompt = async ({ message, onSuccess = () => { }, loop, }) => {
        let authenticated = false;
        while (!authenticated) {
            if (loop === false) authenticated = true;
            try {
                const { success } = await rnBiometrics.simplePrompt({ promptMessage: message || `Unlock Expense Tracker` });
                if (success) {
                    authenticated = true;
                    onSuccess();
                }
            } catch (error) {
                if (
                    error.name === 'Error' &&
                    (error.message.includes('User cancelled') ||
                        error.message.includes('User cancellation') ||
                        error.message.includes('Authentication cancelled') ||
                        error.message.includes('BIOMETRIC_ERROR_USER_CANCELED'))
                ) {
                    continue;
                }
                break;
            }
        }

    }

    return {
        type,
        icon,
        showPrompt,
    }
}