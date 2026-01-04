import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'

const LoadingModal = ({
    visible,
}) => {
    return (
        <Modal
            animationType='fade'
            transparent
            visible={visible}
            statusBarTranslucent
        >
            <View style={styles.ViewWrapper}>
                <View style={styles.Container}>
                    <ActivityIndicator color={COLOR.BLACK} size='small' />
                </View>
            </View>
        </Modal>
    )
}

export default memo(LoadingModal)

const styles = StyleSheet.create({
    ViewWrapper: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLOR.BLACK_30,
    },
    Container: {
        alignItems: "center",
        borderRadius: ResponsiveSizeWp(18),
        padding: ResponsiveSizeWp(18),
        backgroundColor: COLOR.SECONDARY,
        elevation: 5,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        borderColor: COLOR.SECONDARY_LIGHT,
        borderWidth: ResponsiveSizeWp(1),
    },
})