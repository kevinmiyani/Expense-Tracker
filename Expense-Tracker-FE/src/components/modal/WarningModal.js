import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useMemo } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import Feather from 'react-native-vector-icons/Feather';
import { parseBoldText } from '../../helpers/helper-functions'
import AnimatedIcon from '../AnimatedIcon'

const WarningModal = ({
    visible,
    title,
    desc,
    onDismiss = () => { },
}) => {
    const parsedParts = useMemo(() => parseBoldText(desc), [desc]);
    return (
        <Modal
            animationType='fade'
            transparent
            visible={visible}
            statusBarTranslucent
            onRequestClose={onDismiss}
        >
            <View style={styles.viewWrapper}>
                <View style={styles.container}>
                    <AnimatedIcon>
                        <Feather
                            name={'info'}
                            size={ResponsiveSizeWp(35)}
                            color={COLOR.SECONDARY_LIGHT}
                        />
                    </AnimatedIcon>
                    <Text style={styles.titleText}>
                        {title}
                    </Text>
                    <Text style={styles.descText}>
                        {
                            parsedParts?.map((part, index) => (
                                <Text
                                    key={index}
                                    style={part?.bold && { fontFamily: FontFamily.Bold, color: COLOR.WHITE_80 }}
                                >
                                    {part?.text}
                                </Text>
                            ))
                        }
                    </Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={onDismiss}
                    >
                        <Text style={styles.buttonText}>
                            Done
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}

export default memo(WarningModal)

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
})