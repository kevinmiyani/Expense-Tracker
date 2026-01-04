import { Keyboard, KeyboardAvoidingView, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useState } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp, screenHeight, screenWidth, useTopSafeArea } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import QrCodeScanner from './QrCodeScanner'
import { useBackHandler } from '../../hooks/ui/useBackHandler'
import useKeyboardStatus from '../../hooks/ui/useKeyboardStatus'
import VectorIcons from '../../helpers/vector-icons'
import UserInfoCard from './UserInfoCard'
import { getFromReducer, reducers } from '../../redux/helper'
import { getFriendDataByIdAPI } from '../../api/utils'
import { parseApiResponse } from '../../api/helper'
import { showToast } from '../../helpers/helper-functions'
import { regexUserLink } from '../../utils/deeplink'
import { useNavigation } from '@react-navigation/native'
import { Screens } from '../../navigation/helper'

const pages = {
    search: 'search',
    info: 'info',
}

const ScannerModal = ({
    visible,
    forGroup,
    forSplit,
    groupMembers,
    onDismiss = () => { },
    onAddToGroupPress = () => { },
    onAddToSplitPress = () => { },
}) => {

    const topSpace = useTopSafeArea();
    const navigation = useNavigation();
    const authToken = getFromReducer(reducers.AuthReducer);
    const currentUserData = getFromReducer(reducers.UserDataReducer);
    const userUniqueId = currentUserData?.uniqueId;

    const { keyboardVisible } = useKeyboardStatus();

    const [userId, setUserId] = useState('');
    const [searching, setSearching] = useState(false);
    const [screen, setScreen] = useState(pages.search);
    const [userData, setUserData] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    useBackHandler(() => {
        if (keyboardVisible) return true;
        if (screen !== pages.search) {
            setScreen(pages.search);
            return true;
        }
    }, [keyboardVisible, screen])

    const handleQrScan = useCallback((link) => {
        if (searching) return console.log('Searching...');

        if (link) {
            const match = link.match(regexUserLink);
            if (match) {
                const id = match[1];
                handleUserSearch(id);
                setErrorMessage('');
            } else {
                if (errorMessage !== 'Invalid QR code.') setErrorMessage('Invalid QR code.');
            }
        }
    }, [handleUserSearch, searching, errorMessage])

    const handleUserSearch = useCallback(async (id) => {
        try {
            Keyboard.dismiss();

            if (id === userUniqueId) {
                setUserData(currentUserData);
                setScreen(pages.info);
                return;
            }

            setSearching(true);

            const res = await getFriendDataByIdAPI(authToken, id);
            const { isValidApiResponse, apiResponseData, apiResponseMessage } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) {
                if (userId) setUserId('');
                setUserData(apiResponseData);
                setScreen(pages.info);
                setSearching(false);
            } else {
                if (apiResponseMessage) showToast(apiResponseMessage);
            };
        } catch (error) {
            console.log('handleUserSearch: ', error);
            showToast('User not found.');
            setScreen(pages.search);
            setUserData({});
        } finally {
            setSearching(false);
        }
    }, [userId, userUniqueId, authToken, currentUserData])

    const handleMoreInfoPress = useCallback(() => {
        onDismiss();
        navigation.navigate(Screens.UserInfoScreen, { data: userData });
    }, [userData])

    return (
        <Modal
            animationType='fade'
            transparent
            visible={visible}
            statusBarTranslucent
            onRequestClose={() => { if (searching !== true) onDismiss() }}
        >
            <KeyboardAvoidingView
                style={styles.viewWrapper}
                behavior='height'
            >
                {searching !== true && <TouchableOpacity style={styles.dismissOverlay} onPress={onDismiss} />}

                {
                    screen === pages?.search &&
                    <View style={[styles.container, keyboardVisible && { marginTop: topSpace }]}>
                        <Text style={styles.titleText}>
                            {`Find User`}
                        </Text>

                        <QrCodeScanner
                            active={searching === false && keyboardVisible === false}
                            onScanSuccess={handleQrScan}
                            searching={searching}
                        />

                        {
                            errorMessage?.trim() !== '' &&
                            <Text style={styles.errorMessage} numberOfLines={1}>
                                {errorMessage}
                            </Text>
                        }

                        <View style={styles.orContainer}>
                            <View style={styles.orLine} />

                            <Text style={styles.orText} numberOfLines={1}>
                                {`OR`}
                            </Text>

                            <View style={styles.orLine} />
                        </View>

                        <View style={styles.userIdcontainer}>
                            <TextInput
                                style={styles.textInput}
                                placeholder={`User Id`}
                                placeholderTextColor={COLOR.WHITE_40}
                                value={userId}
                                onChangeText={setUserId}
                                maxLength={14}
                                keyboardType='default'
                                autoCapitalize='characters'
                            />

                            {
                                userId?.trim()?.length === 14 &&
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={() => { handleUserSearch(userId) }}
                                >
                                    <VectorIcons.MaterialIcons
                                        name={'person-search'}
                                        color={COLOR.PRIMARY}
                                        size={ResponsiveSizeWp(25)}
                                    />
                                </TouchableOpacity>
                            }
                        </View>
                    </View>
                }

                {
                    screen === pages?.info && userData?.uniqueId &&
                    <UserInfoCard
                        isMe={currentUserData?.uniqueId === userData?.uniqueId}
                        data={userData}
                        forGroup={forGroup}
                        forSplit={forSplit}
                        isInGroup={groupMembers?.some(user => user?.uniqueId === userData?.uniqueId)}
                        onMorePress={handleMoreInfoPress}
                        onAddGroupPress={onAddToGroupPress}
                        onAddToSplitPress={onAddToSplitPress}
                    />
                }
            </KeyboardAvoidingView>
        </Modal>
    )
}

export default memo(ScannerModal)

const styles = StyleSheet.create({
    viewWrapper: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLOR.BLACK_40,
        paddingHorizontal: ResponsiveSizeWp(30),
    },
    dismissOverlay: {
        position: 'absolute',
        top: -screenHeight,
        bottom: -screenHeight,
        left: -screenWidth,
        right: -screenWidth,
    },
    container: {
        zIndex: 10,
        width: '90%',
        alignItems: "center",
        borderRadius: ResponsiveSizeWp(18),
        padding: ResponsiveSizeWp(25),
        backgroundColor: COLOR.GREY_3,
        elevation: 5,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        gap: ResponsiveSizeWp(15),
    },
    titleText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(20),
        textAlign: 'center',
        lineHeight: ResponsiveSizeWp(24),
    },
    button: {
        height: '100%',
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(15),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLOR.SECONDARY_LIGHT,
    },
    buttonText: {
        color: COLOR.SECONDARY_LIGHT,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(15),
    },
    orContainer: {
        width: '92.5%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(5),
    },
    orText: {
        color: COLOR.LIGHTGREY,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(13),
    },
    orLine: {
        flex: 1,
        height: ResponsiveSizeWp(3),
        borderRadius: ResponsiveSizeWp(10),
        backgroundColor: COLOR.GREY_2,
    },
    userIdcontainer: {
        height: ResponsiveSizeWp(45),
        width: '100%',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        alignItems: 'center',
    },
    textInput: {
        flex: 1,
        height: '100%',
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(13),
        borderRadius: ResponsiveSizeWp(15),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1.5),
        backgroundColor: COLOR.GREY,
        paddingHorizontal: ResponsiveSizeWp(15),
    },
    clearButton: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
    },
    loadingWrapper: {
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
        position: 'absolute',
        backgroundColor: COLOR.BLACK_30,
    },
    loadingContainer: {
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
    errorMessage: {
        color: COLOR.RED,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(12),
        marginVertical: -ResponsiveSizeWp(10),
    },
})