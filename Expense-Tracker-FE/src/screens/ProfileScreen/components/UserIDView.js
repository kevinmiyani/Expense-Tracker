import React, { memo, useCallback, useState } from 'react'
import ActionButton from './ActionButton'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { getFromReducer, reducers } from '../../../redux/helper';
import UserIDModal from '../../../components/modal/UserIDModal';

const UserIDView = () => {
    const data = getFromReducer(reducers.UserDataReducer);
    const id = data?.uniqueId;

    const [showQrModal, setShowQrModal] = useState(false);

    const handleOnPress = useCallback(() => { setShowQrModal(true); }, []);
    const handleModalDismiss = useCallback(() => { setShowQrModal(false); }, []);

    return (
        <>
            <ActionButton
                icon={
                    <Ionicons
                        name={'qr-code-outline'}
                        size={ResponsiveSizeWp(15)}
                        color={'#5D5D5D'}
                    />
                }
                title={'User ID'}
                iconBackgroundColor={'#5D5D5D'}
                onPress={handleOnPress}
                rightText={id}
            />

            <UserIDModal
                data={data}
                visible={showQrModal}
                onDismiss={handleModalDismiss}
            />
        </>
    )
}

export default memo(UserIDView)