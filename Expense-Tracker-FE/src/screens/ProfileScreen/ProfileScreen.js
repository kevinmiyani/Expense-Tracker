import {
    Text,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './ProfileScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import { ScrollView } from 'react-native-gesture-handler';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import ProfileContainer from './components/ProfileContainer';
import ActionButton from './components/ActionButton';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import UserIDView from './components/UserIDView';
import ConfirmationModal from '../../components/modal/ConfirmationModal';
import VectorIcons from '../../helpers/vector-icons';
import BottomBannerAdWrapper from '../../components/ads/BottomBannerAdWrapper';

const ProfileScreen = () => {

    const {
        topSpace,
        logoutConfirmationVisible,

        handleFriendsPress,
        handleReportPress,
        handleSettingsPress,
        handleLogoutPress,
        handleLogoutConfirmation,
        handleLogoutDismiss,
    } = useScreenHooks();

    return (
        <BottomBannerAdWrapper>
            <View style={[styles.container, { paddingTop: topSpace }]}>
                <ScreenHeader title={'Profile'} />

                <ScrollView
                    style={[styles.container, { marginTop: ResponsiveSizeWp(20), }]}
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* Profile */}
                    <ProfileContainer />

                    {/* User ID */}
                    <UserIDView />

                    {/* Friends */}
                    <ActionButton
                        icon={
                            <FontAwesome5
                                name={'user-alt'}
                                size={ResponsiveSizeWp(13)}
                                color={'#7071F2'}
                            />
                        }
                        title={'Friends'}
                        iconBackgroundColor={'#7071F2'}
                        onPress={handleFriendsPress}
                    />

                    {/* Report */}
                    <ActionButton
                        icon={
                            <VectorIcons.FontAwesome6
                                name={'chart-pie'}
                                size={ResponsiveSizeWp(14)}
                                color={'#FF9800'}
                            />
                        }
                        title={'Report'}
                        iconBackgroundColor={'#FF9800'}
                        onPress={handleReportPress}
                    />

                    {/* Settings */}
                    <ActionButton
                        icon={
                            <VectorIcons.Ionicons
                                name={'settings-sharp'}
                                size={ResponsiveSizeWp(17)}
                                color={'#049F72'}
                            />
                        }
                        title={'Settings'}
                        iconBackgroundColor={'#049F72'}
                        onPress={handleSettingsPress}
                    />

                    {/* Logout */}
                    <ActionButton
                        icon={
                            <FontAwesome
                                name={'power-off'}
                                size={ResponsiveSizeWp(17)}
                                color={'#E42053'}
                            />
                        }
                        title={'Logout'}
                        iconBackgroundColor={'#E42053'}
                        onPress={handleLogoutPress}
                    />
                </ScrollView>

                {
                    logoutConfirmationVisible === true &&
                    <ConfirmationModal
                        visible={logoutConfirmationVisible}
                        title={'Logout'}
                        desc={`Are you sure you want to logout?`}
                        onDismiss={handleLogoutDismiss}
                        onDonePress={handleLogoutConfirmation}
                        positiveButtonText='Yes'
                        nagativeButtonText='No'
                        flexDirection='row'
                    />
                }
            </View>
        </BottomBannerAdWrapper>
    )
}

export default ProfileScreen