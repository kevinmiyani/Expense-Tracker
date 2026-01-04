import {
    KeyboardAvoidingView,
    ScrollView,
} from 'react-native'
import React, { useCallback } from 'react'
import useScreenHooks from './ManageTransactionScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import InputField from '../../components/inputs/InputField';
import { keyboardType } from '../../helpers/strings';
import DatePicker from '../../components/inputs/DatePicker';
import moment from 'moment';
import { DATE_STORE_FORMAT, EXPENSE_CATEGORIES, INCOME_CATEGORIES, SPLIT_DISTRIBUTION, TRANSACTION_MODES, TRANSACTION_TYPES, } from '../../helpers/helper';
import SelectionList from '../../components/inputs/SelectionList';
import LoadingModal from '../../components/modal/LoadingModal';
import WarningModal from '../../components/modal/WarningModal';
import ConfirmationModal from '../../components/modal/ConfirmationModal';
import TransactionModeSelection from './components/TransactionModeSelection';
import SplitWith from './components/SplitWith';

const ManageTransactionScreen = () => {

    const {
        topSpace,
        data,
        wallets,
        loading,
        splitWithData,
        isEditMode,
        alertData,
        alertVisibility,
        confirmationVisible,

        handleSubmit,
        handleChanges,
        handleModalDissmiss,
        handleConfirmationDissmiss,
        handleConfirmationPress,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            behavior={iOS_Device ? 'padding' : 'height'}
            style={[styles.container, { paddingTop: topSpace }]}
        >
            <ScreenHeader title={isEditMode ? 'Modify Transaction' : 'Add Transaction'} />

            <ScrollView
                style={[styles.container, { marginTop: ResponsiveSizeWp(20), }]}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                <TransactionModeSelection
                    selected={data?.mode}
                    onSelect={useCallback((value) => handleChanges('mode', value?.id), [])}
                    disabled={isEditMode}
                />

                <SelectionList
                    placeholder={'Type'}
                    data={data?.mode === TRANSACTION_MODES[1]?.id ? TRANSACTION_TYPES.filter(type => type.id !== TRANSACTION_TYPES[2]?.id) : TRANSACTION_TYPES}
                    selected={TRANSACTION_TYPES?.find(value => value?.id == data?.type) ?? ''}
                    onSelect={useCallback((value) => handleChanges('type', value?.id), [])}
                    disabled={isEditMode}
                />

                {
                    data?.type === TRANSACTION_TYPES[2].id ?
                        <>
                            <SelectionList
                                valueField='_id'
                                placeholder={'From Wallet'}
                                data={wallets}
                                selected={wallets?.find(value => value?._id == data?.fromWallet?._id) ?? ''}
                                onSelect={(value) => handleChanges('fromWallet', value)}
                                disabled={isEditMode}
                            />
                            {
                                data?.fromWallet?._id &&
                                <SelectionList
                                    placeholder={'Wallet'}
                                    valueField='_id'
                                    // data={wallets?.filter((wallet) => wallet?._id !== data?.fromWallet?._id && wallet?.type !== data?.fromWallet?.type)}
                                    data={wallets?.filter((wallet) => wallet?._id !== data?.fromWallet?._id)}
                                    selected={wallets?.find(value => value?._id == data?.wallet?._id) ?? ''}
                                    onSelect={(value) => handleChanges('wallet', value)}
                                    disabled={isEditMode}
                                />
                            }
                        </>
                        :
                        <SelectionList
                            placeholder={'Wallet'}
                            valueField='_id'
                            data={wallets}
                            selected={wallets?.find(value => value?._id == data?.wallet?._id) ?? ''}
                            onSelect={(value) => handleChanges('wallet', value)}
                            disabled={isEditMode}
                        />
                }

                {
                    data?.type === TRANSACTION_TYPES[0]?.id &&
                    <SelectionList
                        placeholder={'Expense Category'}
                        data={EXPENSE_CATEGORIES}
                        selected={EXPENSE_CATEGORIES?.find(value => value?.id == data?.expenseCategory) ?? ''}
                        onSelect={(value) => handleChanges('expenseCategory', value?.id)}
                    />
                }

                {
                    data?.type === TRANSACTION_TYPES[1]?.id &&
                    <SelectionList
                        placeholder={'Income Category'}
                        data={INCOME_CATEGORIES}
                        selected={INCOME_CATEGORIES?.find(value => value?.id == data?.incomeCategory) ?? ''}
                        onSelect={(value) => handleChanges('incomeCategory', value?.id)}
                    />
                }

                <DatePicker
                    placeholder={'Date'}
                    date={data?.date ? moment(new Date(data.date)).format(DATE_STORE_FORMAT).toString() : ''}
                    minDate={moment(new Date('2000-01-01')).format(DATE_STORE_FORMAT).toString()}
                    maxDate={moment(new Date()).format(DATE_STORE_FORMAT).toString()}
                    setSelectedDate={useCallback((date) => { handleChanges('date', date) }, [])}
                />

                <InputField
                    placeholder={'Amount'}
                    optional={'Rs.'}
                    value={data?.amount}
                    onChangeText={useCallback((text) => { handleChanges('amount', text) }, [])}
                    keyboardType={keyboardType.number_pad}
                    maxLength={15}
                />

                {
                    data?.mode === TRANSACTION_MODES[1]?.id &&
                    <>
                        <SelectionList
                            placeholder={'Split Distribution'}
                            data={SPLIT_DISTRIBUTION}
                            selected={SPLIT_DISTRIBUTION?.find(value => value?.id == data?.splitDistribution) ?? ''}
                            onSelect={(value) => handleChanges('splitDistribution', value?.id)}
                        />

                        <SplitWith
                            data={data?.splitWith}
                            splitDistribution={data?.splitDistribution}
                            amount={parseInt(data?.amount) || 0}
                            onChange={(list) => { handleChanges('splitWith', list) }}
                            members={splitWithData}
                        />
                    </>
                }

                <InputField
                    placeholder={'Description'}
                    value={data?.desc}
                    onChangeText={useCallback((text) => { handleChanges('desc', text) }, [])}
                    multiline
                />

                <InputField
                    placeholder={'Transaction ID'}
                    optional
                    value={data?.transactionId}
                    onChangeText={useCallback((text) => { handleChanges('transactionId', text) }, [])}
                />
            </ScrollView>

            <PrimaryButton title={'Submit'} onPress={handleSubmit} />

            {loading === true && confirmationVisible !== true && alertVisibility !== true && <LoadingModal visible={loading} />}

            {
                loading !== true && confirmationVisible !== true && alertVisibility === true &&
                <WarningModal
                    visible={alertVisibility}
                    title={alertData?.title}
                    desc={alertData?.message}
                    onDismiss={handleModalDissmiss}
                />
            }

            {
                loading !== true && confirmationVisible === true && alertVisibility !== true &&
                <ConfirmationModal
                    visible={confirmationVisible}
                    title={isEditMode ? 'Modify Transaction' : 'Add Transaction'}
                    desc={`Are you sure you want to ${isEditMode ? 'modify' : 'add'} this transaction`}
                    onDismiss={handleConfirmationDissmiss}
                    onDonePress={handleConfirmationPress}
                />
            }
        </KeyboardAvoidingView>
    )
}

export default ManageTransactionScreen