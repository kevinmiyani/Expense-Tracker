import {
    ActivityIndicator,
    Image,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './LoginScreen.Hooks';
import { styles } from './styles';
import { BANNER } from '../../assets/assets';
import { COLOR } from '../../helpers/colors';

const LoginScreen = () => {

    const {
        topSpace,
        loading,

        googleAuth,
    } = useScreenHooks();

    return (
        <View style={[styles.Container, { paddingTop: topSpace }]}>
            <View style={styles.ContentContainer}>
                <Image
                    source={BANNER}
                    style={styles.ContentContainer}
                    resizeMode='center'
                />
            </View>

            <Text style={styles.TitleText}>
                {`Always take control\nof your finances`}
            </Text>

            <Text style={styles.DescText}>
                {`Finances must be arranged to set a better lifestyle in future`}
            </Text>

            <TouchableOpacity
                style={styles.Button}
                disabled={loading}
                onPress={googleAuth}
                activeOpacity={1}
            >
                <Text style={styles.ButtonText}>Continue with Google</Text>
                {loading && <ActivityIndicator size={'small'} color={COLOR.BLACK} />}
            </TouchableOpacity>
        </View>
    )
}

export default LoginScreen