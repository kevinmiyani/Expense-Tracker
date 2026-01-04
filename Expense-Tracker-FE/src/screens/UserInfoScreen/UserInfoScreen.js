import {
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './UserInfoScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import ProfileContainer from './components/ProfileContainer';
import DataView from './components/DataView';

const UserInfoScreen = () => {

    const {
        topSpace,
        userData,
    } = useScreenHooks();

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <ScreenHeader title={'User Information'} />

            {/* Profile */}
            <View style={styles.paddingHorizontal}>
                <ProfileContainer data={userData} />
            </View>

            {/* Transactions / Requests */}
            <DataView data={userData} />
        </View>
    )
}

export default UserInfoScreen