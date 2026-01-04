import { StyleSheet, Text, TouchableOpacity, } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { COLOR } from '../../../helpers/colors';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { FontFamily } from '../../../helpers/fonts';
import { friendListManageAPI } from '../../../api/utils';
import { getFromReducer, reducers } from '../../../redux/helper';
import { parseApiResponse } from '../../../api/helper';
import { showToast } from '../../../helpers/helper-functions';
import LoadingModal from '../../../components/modal/LoadingModal';

const FriendButton = ({
    data,
}) => {
    const authToken = getFromReducer(reducers.AuthReducer);

    const [isFriend, setIsFriend] = useState(data?.isFriend);
    const [loading, setLoading] = useState(false);

    useEffect(() => { setIsFriend(data?.isFriend) }, [data?.isFriend])

    const handleOnPress = useCallback(async () => {
        try {
            setLoading(true);
            const body = { friendId: data?._id };
            if (isFriend === true) body['type'] = 'remove';
            const res = await friendListManageAPI(authToken, body);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);
            if (isValidApiResponse) setIsFriend(pre => !pre);
            showToast(apiResponseMessage);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.log(`FriendButton handleOnPress:`, error);
        }
    }, [data, data?.isFriend, isFriend])

    return (
        <>
            <TouchableOpacity
                style={[styles.container, isFriend === true && { backgroundColor: COLOR.RED }, isFriend === false && { backgroundColor: COLOR.GREEN }]}
                onPress={handleOnPress}
            >
                <Text style={styles.text} numberOfLines={1}>
                    {isFriend ? `Remove from Friends` : `Add to Friends`}
                </Text>
            </TouchableOpacity>

            {loading === true && <LoadingModal visible={loading} />}
        </>
    )
}

export default memo(FriendButton)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLOR.LIGHTGREY,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ResponsiveSizeWp(15),
        height: ResponsiveSizeWp(35),
        borderRadius: ResponsiveSizeWp(15),
        gap: ResponsiveSizeWp(5),
    },
    text: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(13),
    }
})