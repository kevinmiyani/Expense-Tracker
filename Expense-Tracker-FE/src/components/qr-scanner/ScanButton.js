import { Image, StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo, useCallback, useState } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { SCANNER_ICON } from '../../assets/assets'
import ScannerModal from './ScannerModal'

const ScanButton = ({
    forGroup,
    groupMembers,
    onAddToGroupPress = () => { },
}) => {
    const [modalVisible, setModalVisible] = useState(false);

    const handleOnPress = useCallback(() => {
        setModalVisible(true);
    }, [])

    const handleDismiss = useCallback(() => {
        setModalVisible(false);
    }, [])

    const handleAddToGroupPress = useCallback((data) => {
        if (forGroup) onAddToGroupPress(data);
    }, [forGroup])

    return (
        <>
            <TouchableOpacity
                style={styles.container}
                onPress={handleOnPress}
            >
                <Image
                    source={SCANNER_ICON}
                    style={styles.icon}
                    resizeMode='contain'
                />
            </TouchableOpacity>
            {
                modalVisible &&
                <ScannerModal
                    forGroup={forGroup}
                    groupMembers={groupMembers}
                    visible={modalVisible}
                    onDismiss={handleDismiss}
                    onAddToGroupPress={handleAddToGroupPress}
                />
            }
        </>
    )
}

export default memo(ScanButton)

const styles = StyleSheet.create({
    container: {
        width: ResponsiveSizeWp(40),
        aspectRatio: 1 / 1,
        backgroundColor: COLOR.GREY_2,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        tintColor: COLOR.WHITE,
        height: ResponsiveSizeWp(25),
        aspectRatio: 1 / 1,
    },
})