import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive'
import { COLOR } from '../../helpers/colors'
import { FontFamily } from '../../helpers/fonts'
import UserIDView from './UserIDView'
import FriendButton from './FriendButton'
import VectorIcons from '../../helpers/vector-icons'

const UserInfoCard = ({
    data,
    isMe,
    forGroup,
    forSplit,
    isInGroup,
    onAddGroupPress = () => { },
    onMorePress = () => { },
    onAddToSplitPress = () => { },
}) => {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: data.image }}
                style={styles.imageStyle}
                resizeMode='cover'
            />

            <Text style={styles.nameText} numberOfLines={1}>
                {data?.name}
            </Text>

            <Text style={styles.emailText} numberOfLines={1} ellipsizeMode='middle'>
                {data?.email}
            </Text>

            {
                isMe !== true &&
                <TouchableOpacity
                    style={styles.moreInfoButton}
                    onPress={onMorePress}
                >
                    <Text style={styles.moreInfoButtonText} numberOfLines={1}>
                        {`More information`}
                    </Text>
                </TouchableOpacity>
            }

            <View style={styles.buttonContainer}>
                <UserIDView data={data} />
                {isMe !== true && <FriendButton data={data} />}
            </View>

            {
                isMe !== true && forGroup === true &&
                <TouchableOpacity
                    style={[styles?.groupButton, isInGroup && { borderColor: COLOR.TOMETO_LIGHT }]}
                    onPress={() => { onAddGroupPress(data) }}
                >
                    <Text style={[styles.groupButtonText, isInGroup && { color: COLOR.TOMETO_LIGHT }]} numberOfLines={1}>
                        {isInGroup === true ? `Remove from Group` : `Add to Group`}
                    </Text>

                    <VectorIcons.Entypo
                        name={'plus'}
                        color={isInGroup ? COLOR.TOMETO_LIGHT : COLOR.SECONDARY_LIGHT}
                        size={ResponsiveSizeWp(20)}
                        style={{ transform: [{ rotate: isInGroup ? '45deg' : '0deg', }] }}
                    />
                </TouchableOpacity>
            }

            {
                isMe !== true && forSplit === true &&
                <TouchableOpacity
                    style={[styles.splitButton]}
                    onPress={() => { onAddToSplitPress(data) }}
                >
                    <Text style={[styles.splitButtonText]} numberOfLines={1}>
                        {`Split with ${data?.name}`}
                    </Text>
                </TouchableOpacity>
            }
        </View>
    )
}

export default memo(UserInfoCard)

const styles = StyleSheet.create({
    container: {
        zIndex: 10,
        minWidth: '90%',
        maxWidth: '95%',
        alignItems: "center",
        borderRadius: ResponsiveSizeWp(18),
        padding: ResponsiveSizeWp(20),
        backgroundColor: COLOR.GREY_3,
        elevation: 5,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    imageStyle: {
        width: ResponsiveSizeWp(70),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(70),
        overflow: 'hidden',
        borderWidth: ResponsiveSizeWp(2),
        borderColor: COLOR.WHITE,
        marginTop: ResponsiveSizeWp(10),
    },
    nameText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(20),
        color: COLOR.WHITE,
        marginTop: iOS_Device ? ResponsiveSizeWp(15) : ResponsiveSizeWp(10),
    },
    emailText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(13),
        color: COLOR.LIGHTGREY,
        marginTop: iOS_Device ? ResponsiveSizeWp(5) : 0,
    },
    moreInfoButton: {
        width: '100%',
        alignItems: 'center',
        marginTop: ResponsiveSizeWp(8),
    },
    moreInfoButtonText: {
        textDecorationLine: 'underline',
        color: COLOR.LIGHTGREY_2,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(9),
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
        marginTop: ResponsiveSizeWp(15),
        alignItems: 'center',
        justifyContent: 'center',
    },
    groupButton: {
        marginTop: ResponsiveSizeWp(15),
        borderColor: COLOR.SECONDARY_LIGHT,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: ResponsiveSizeWp(35),
        borderRadius: ResponsiveSizeWp(15),
        gap: ResponsiveSizeWp(2),
        borderWidth: ResponsiveSizeWp(1.2),
        paddingRight: ResponsiveSizeWp(11),
        paddingLeft: ResponsiveSizeWp(15),
    },
    groupButtonText: {
        color: COLOR.SECONDARY_LIGHT,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(12),
    },
    splitButton: {
        marginTop: ResponsiveSizeWp(15),
        backgroundColor: COLOR.SECONDARY_LIGHT,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(20),
        height: ResponsiveSizeWp(30),
        borderRadius: ResponsiveSizeWp(13),
    },
    splitButtonText: {
        color: COLOR.PRIMARY,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(12),
    },
})