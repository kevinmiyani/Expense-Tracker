import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useMemo } from 'react'
import { COLOR } from '../../helpers/colors'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import Octicons from 'react-native-vector-icons/Octicons';
import { parseBoldText } from '../../helpers/helper-functions'
import AnimatedIcon from '../AnimatedIcon'

const ConfirmationModal = ({
    visible,
    title,
    desc,
    positiveButtonText = `Continue`,
    nagativeButtonText = `Cancel`,
    onDismiss = () => { },
    onDonePress = () => { },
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
                        <Octicons
                            name={'question'}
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
                    <View style={[{ width: '100%', flexDirection: 'row', gap: ResponsiveSizeWp(10), },]}>
                        <TouchableOpacity
                            style={styles.button}
                            onPress={onDonePress}
                        >
                            <Text style={styles.buttonText}>
                                {positiveButtonText}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.button, { borderWidth: ResponsiveSizeWp(1), backgroundColor: COLOR.GREY_3, borderColor: COLOR.SECONDARY_LIGHT }]}
                            onPress={onDismiss}
                        >
                            <Text style={[styles.buttonText, { color: COLOR.SECONDARY_LIGHT }]}>
                                {nagativeButtonText}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default memo(ConfirmationModal)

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
        fontSize: ResponsiveSizeWp(14),
        textAlign: 'center',
        lineHeight: iOS_Device ? ResponsiveSizeWp(21) : ResponsiveSizeWp(23),
    },
    button: {
        flex: 1,
        height: ResponsiveSizeWp(40),
        backgroundColor: COLOR.SECONDARY_LIGHT,
        borderRadius: ResponsiveSizeWp(20),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ResponsiveSizeWp(10),
        marginBottom: ResponsiveSizeWp(5),
    },
    buttonText: {
        color: COLOR.BLACK,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(15),
    },
})