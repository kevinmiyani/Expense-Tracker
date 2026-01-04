import {
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './SettingsScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import { ScrollView } from 'react-native-gesture-handler';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import BiometricsCard from './components/BiometricsCard';
import ActionButton from './components/ActionButton';
import VectorIcons from '../../helpers/vector-icons';
import ConfirmationModal from '../../components/modal/ConfirmationModal';
import LoadingModal from '../../components/modal/LoadingModal';
import VersionText from './components/VersionText';

const SettingsScreen = () => {

    const {
        topSpace,
        user,
        loading,
        deleteAccountConfirmationVisible,

        handleAccountDeletePress,
        handleDeleteAccountConfirmation,
        handleDeleteAccountDismiss,
    } = useScreenHooks();

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <ScreenHeader title={'Settings'} />

            <ScrollView
                style={[styles.container, { marginTop: ResponsiveSizeWp(20), }]}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                <BiometricsCard />

                <ActionButton
                    icon={
                        <VectorIcons.MaterialIcons
                            name={'delete-forever'}
                            size={ResponsiveSizeWp(18.5)}
                            color={'#D32F2F'}
                        />
                    }
                    title={'Delete Account'}
                    iconBackgroundColor={'#D32F2F'}
                    onPress={handleAccountDeletePress}
                />
            </ScrollView>

            <VersionText />

            {
                deleteAccountConfirmationVisible === true && loading !== true &&
                <ConfirmationModal
                    visible={deleteAccountConfirmationVisible === true && loading !== true}
                    title={'Delete Account'}
                    desc={`This action will permanently delete your account **(${user?.email})** and all related data. Do you want to continue?`}
                    onDismiss={handleDeleteAccountDismiss}
                    onDonePress={handleDeleteAccountConfirmation}
                    positiveButtonText='Yes'
                    nagativeButtonText='No'
                    flexDirection='row'
                />
            }

            {
                deleteAccountConfirmationVisible !== true && loading === true &&
                <LoadingModal
                    visible={deleteAccountConfirmationVisible !== true && loading === true}
                />
            }
        </View>
    )
}

export default SettingsScreen