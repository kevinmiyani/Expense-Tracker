import { StyleSheet, Text, TouchableOpacity, } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { getFromReducer, reducers } from '../../redux/helper';
import { friendListManageAPI } from '../../api/utils';
import { parseApiResponse } from '../../api/helper';
import { COLOR } from '../../helpers/colors';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { FontFamily } from '../../helpers/fonts';
import { showToast } from '../../helpers/helper-functions';

const FriendButton = ({
    data,
}) => {
    const authToken = getFromReducer(reducers.AuthReducer);

    const [isFriend, setIsFriend] = useState(data?.isFriend);

    useEffect(() => { setIsFriend(data?.isFriend) }, [data?.isFriend])

    const handleOnPress = useCallback(async () => {
        try {
            const body = { friendId: data?._id };
            if (isFriend === true) body['type'] = 'remove';
            const res = await friendListManageAPI(authToken, body);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);
            if (isValidApiResponse) setIsFriend(pre => !pre);
            showToast(apiResponseMessage);
        } catch (error) {
            console.log(`FriendButton handleOnPress:`, error);
        }
    }, [data, data?.isFriend, isFriend])

    return (
        <TouchableOpacity
            style={[styles.container, isFriend === true && { backgroundColor: COLOR.RED }, isFriend === false && { backgroundColor: COLOR.GREEN }]}
            onPress={handleOnPress}
        >
            <Text style={styles.text} numberOfLines={1}>
                {isFriend ? `Remove from Friends` : `Add to Friends`}
            </Text>
        </TouchableOpacity>
    )
}

export default memo(FriendButton)

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLOR.LIGHTGREY,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(13),
        height: ResponsiveSizeWp(30),
        borderRadius: ResponsiveSizeWp(13),
    },
    text: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(10),
    }
})