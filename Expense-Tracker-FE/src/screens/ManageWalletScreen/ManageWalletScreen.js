import {
    Image,
    KeyboardAvoidingView,
    ScrollView,
    TouchableOpacity,
} from 'react-native'
import React, { useCallback } from 'react'
import useScreenHooks from './ManageWalletScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import { COLOR } from '../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import InputField from '../../components/inputs/InputField';
import SelectionList from '../../components/inputs/SelectionList';
import LoadingModal from '../../components/modal/LoadingModal';
import ImageSelection from '../../components/inputs/ImageSelection';
import ConfirmationModal from '../../components/modal/ConfirmationModal';

const ManageWalletScreen = () => {

    const {
        topSpace,
        oldWalletData,
        data,
        WALLETS_TYPES,
        loading,
        removeConfirmationVisible,
        updateConfirmationVisible,

        handleAddWallet,
        handleUpdateWallet,
        handleRemoveWallet,
        handleChanges,
        handleRemoveDismiss,
        handleUpdateDismiss,
        handleRemovePress,
        handleUpdatePress,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            behavior={iOS_Device ? 'padding' : 'height'}
            style={[styles.container, { paddingTop: topSpace }]}
        >
            <ScreenHeader title={oldWalletData ? 'Update Wallet' : 'New Wallet'} />

            <ScrollView
                style={[styles.container, { marginTop: ResponsiveSizeWp(20), }]}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                <InputField
                    placeholder={'Wallet Name'}
                    value={data?.name}
                    onChangeText={useCallback((text) => { handleChanges('name', text) }, [])}
                />

                <SelectionList
                    placeholder={'Type'}
                    data={WALLETS_TYPES}
                    selected={WALLETS_TYPES?.find(value => value?.id == data?.type) ?? ''}
                    onSelect={useCallback((value) => handleChanges('type', value?.id), [])}
                />

                {/* {
                    data?.type !== WALLETS_TYPES[0].id &&
                    <InputField
                        placeholder={'Amount'}
                        optional={'Rs.'}
                        value={data?.balance}
                        onChangeText={(text) => { handleChanges('balance', text) }}
                        keyboardType={keyboardType.number_pad}
                    />
                } */}

                <InputField
                    placeholder={'Wallet Icon'}
                    optional={'URL'}
                    value={data?.icon}
                    onChangeText={useCallback((text) => {
                        handleChanges('icon', text);
                        handleChanges('iconAssets', null);
                    }, [])}
                />

                <ImageSelection
                    withOr
                    onSelected={useCallback((icon) => {
                        handleChanges('icon', icon?.path);
                        handleChanges('iconAssets', icon);
                    }, [])}
                />

                {
                    (data?.icon?.startsWith('http') || data?.iconAssets != null) &&
                    <Image
                        style={styles.iconPreview}
                        source={{ uri: data?.icon }}
                        resizeMode='cover'
                    />
                }
            </ScrollView>

            {
                oldWalletData ?
                    <PrimaryButton title={'Update Wallet'} onPress={handleUpdateWallet}>
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={handleRemoveWallet}
                        >
                            <Feather
                                name={'trash-2'}
                                color={COLOR.WHITE}
                                size={ResponsiveSizeWp(25)}
                            />
                        </TouchableOpacity>
                    </PrimaryButton>
                    :
                    <PrimaryButton title={'Add Wallet'} onPress={handleAddWallet} />
            }

            {loading === true && removeConfirmationVisible !== true && updateConfirmationVisible !== true && <LoadingModal visible={loading === true && removeConfirmationVisible !== true && updateConfirmationVisible !== true} />}

            {
                loading !== true && removeConfirmationVisible === true && updateConfirmationVisible !== true &&
                <ConfirmationModal
                    visible={loading !== true && removeConfirmationVisible === true && updateConfirmationVisible !== true}
                    title={'Remove Wallet'}
                    desc={`Do you really want to remove **${oldWalletData?.name}** wallet? This action can't be undone.`}
                    onDismiss={handleRemoveDismiss}
                    onDonePress={handleRemovePress}
                    positiveButtonText='Yes'
                    nagativeButtonText='No'
                />
            }

            {
                loading !== true && removeConfirmationVisible !== true && updateConfirmationVisible === true &&
                <ConfirmationModal
                    visible={loading !== true && removeConfirmationVisible !== true && updateConfirmationVisible === true}
                    title={'Update Wallet'}
                    desc={`Do you really want to save the changes to **${oldWalletData?.name}** wallet?`}
                    onDismiss={handleUpdateDismiss}
                    onDonePress={handleUpdatePress}
                    positiveButtonText='Yes'
                    nagativeButtonText='No'
                />
            }
        </KeyboardAvoidingView>
    )
}

export default ManageWalletScreen