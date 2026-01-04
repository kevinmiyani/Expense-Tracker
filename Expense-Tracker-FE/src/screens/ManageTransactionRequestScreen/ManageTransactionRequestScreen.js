import {
    KeyboardAvoidingView,
    ScrollView,
    Text,
    View,
} from 'react-native'
import React, { useCallback } from 'react'
import useScreenHooks from './ManageTransactionRequestScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import { CategoryIcon } from '../../assets/assets';
import { COLOR } from '../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import SplitWith from './components/SplitWith';
import InputField from '../../components/inputs/InputField';
import SelectionList from '../../components/inputs/SelectionList';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import DatePicker from '../../components/inputs/DatePicker';
import { DATE_STORE_FORMAT, EXPENSE_CATEGORIES, INCOME_CATEGORIES, SPLIT, TRANSACTION_TYPES } from '../../helpers/helper';
import moment from 'moment';
import LoadingModal from '../../components/modal/LoadingModal';
import TransactionCard from '../../components/transaction/TransactionCard';

const ManageTransactionRequestScreen = () => {

    const {
        topSpace,
        data,
        transactionData,
        wallets,
        loading,
        mode,

        handleChanges,
        handleAddPress,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            behavior={iOS_Device ? 'padding' : 'height'}
            style={[styles.container, { paddingTop: topSpace }]}
        >
            <ScreenHeader title={'Transaction Request'} />

            <ScrollView
                style={[styles.container, { marginTop: ResponsiveSizeWp(20) }]}
                contentContainerStyle={styles.contentContainer}
                bounces={false}
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.cardContainer, { flexDirection: 'row', alignItems: 'center', }]}>
                    <View
                        style={[
                            styles.iconContainer,
                            data?.requestExpenseCategory?.color && { backgroundColor: data?.requestExpenseCategory?.color },
                            data?.requestIncomeCategory?.color && { backgroundColor: data?.requestIncomeCategory?.color },
                        ]}
                    >
                        <View
                            style={[
                                styles.iconCircle,
                                data?.requestExpenseCategory?.icon?.color && { backgroundColor: data?.requestExpenseCategory?.icon?.color },
                                data?.requestIncomeCategory?.icon?.color && { backgroundColor: data?.requestIncomeCategory?.icon?.color },
                            ]}
                        >
                            {
                                data?.requestIncomeCategory?.icon ?
                                    <CategoryIcon icon={{ ...data?.requestIncomeCategory?.icon, color: data?.requestIncomeCategory?.color }} />
                                    :
                                    data?.requestExpenseCategory?.icon ?
                                        <CategoryIcon icon={{ ...data?.requestExpenseCategory?.icon, color: data?.requestExpenseCategory?.color }} />
                                        :
                                        <CategoryIcon icon={{ ...SPLIT?.icon, color: SPLIT?.color }} />
                            }
                        </View>
                    </View>
                    <Text style={styles.typeText} numberOfLines={1}>{data?.title}</Text>
                    <Text style={[styles.amountText, data?.formattedAmount?.startsWith('-') && { color: COLOR.TOMETO_LIGHT }]} numberOfLines={1}>{data?.formattedAmount}</Text>
                </View>

                <View style={[styles.cardContainer]}>
                    <View style={styles.descContainer}>
                        <Text style={styles.descText}>{data?.message}</Text>
                    </View>
                    {data?.formattedDate && <Text style={styles.dateText} numberOfLines={1}>{data?.formattedDate}</Text>}
                </View>

                {
                    data?.splitWith?.length > 0 &&
                    <SplitWith
                        from={data?.requestFrom?._id}
                        to={data?.requestTo}
                        isExpense={data?.isExpense}
                        data={data?.splitWith}
                        amount={data?.amount}
                        disabled={data?.userActionDisable}
                    />
                }

                {
                    transactionData &&
                    mode === 'settlement-request' &&
                    <>
                        <View style={styles.separetorContainer}>
                            <View style={styles.separetorLine} />

                            <Text style={styles.separetorText}>
                                {`Settlement For`}
                            </Text>

                            <View style={styles.separetorLine} />
                        </View>
                        <TransactionCard disabled={data?.userActionDisable} data={transactionData} />
                    </>
                }

                {
                    data?.allActionDisable !== true ?
                        <>

                            <View style={styles.separetorContainer}>
                                <View style={styles.separetorLine} />

                                <Text style={styles.separetorText}>
                                    Transaction Details
                                </Text>

                                <View style={styles.separetorLine} />
                            </View>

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

                            <SelectionList
                                placeholder={'Wallet'}
                                valueField='_id'
                                data={wallets}
                                selected={wallets?.find(value => value?._id == data?.wallet?._id) ?? ''}
                                onSelect={(value) => handleChanges('wallet', value)}
                            />

                            <DatePicker
                                placeholder={'Date'}
                                date={data?.date ? moment(new Date(data?.date)).format(DATE_STORE_FORMAT).toString() : ''}
                                minDate={moment(new Date(data?.requestDate || '2000-01-01')).format(DATE_STORE_FORMAT).toString()}
                                maxDate={moment(new Date()).format(DATE_STORE_FORMAT).toString()}
                                setSelectedDate={useCallback((date) => { handleChanges('date', date) }, [])}
                            />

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
                        </>
                        :
                        data?.toName &&
                        <Text style={styles.awaitText}>
                            {`Request sent.\nWaiting for ${data?.toName} to proceed.`}
                        </Text>
                }
            </ScrollView>

            {data?.allActionDisable !== true && <PrimaryButton title={'Add Transaction'} onPress={handleAddPress} />
            }
            {loading === true && <LoadingModal visible={loading} />}
        </KeyboardAvoidingView>
    )
}

export default ManageTransactionRequestScreen