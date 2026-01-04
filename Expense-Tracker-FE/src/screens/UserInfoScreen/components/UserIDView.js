import React, { memo, useCallback, useState } from 'react'
import UserIDModal from '../../../components/modal/UserIDModal';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLOR } from '../../../helpers/colors';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { FontFamily } from '../../../helpers/fonts';
import Ionicons from 'react-native-vector-icons/Ionicons';

const UserIDView = ({
    data,
}) => {
    const id = data?.uniqueId;

    const [showQrModal, setShowQrModal] = useState(false);

    const handleOnPress = useCallback(() => { setShowQrModal(true); }, []);
    const handleModalDismiss = useCallback(() => { setShowQrModal(false); }, []);

    return (
        <>
            <TouchableOpacity
                style={styles.container}
                onPress={handleOnPress}
            >
                <Ionicons
                    name={'qr-code-outline'}
                    size={ResponsiveSizeWp(16)}
                    color={COLOR.WHITE}
                />
                <Text style={styles.idText} numberOfLines={1}>
                    {id}
                </Text>
            </TouchableOpacity>

            <UserIDModal
                data={data}
                visible={showQrModal}
                onDismiss={handleModalDismiss}
            />
        </>
    )
}

export default memo(UserIDView)

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLOR.LIGHTGREY,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(15),
        height: ResponsiveSizeWp(35),
        borderRadius: ResponsiveSizeWp(15),
        gap: ResponsiveSizeWp(5),
    },
    idText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(13),
    }
})