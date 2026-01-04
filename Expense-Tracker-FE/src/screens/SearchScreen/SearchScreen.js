import {
    ActivityIndicator,
    KeyboardAvoidingView,
    View,
} from 'react-native'
import React, { useCallback } from 'react'
import useScreenHooks from './SearchScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import Searchbar from '../../components/Searchbar';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import { COLOR } from '../../helpers/colors';
import TransactionList from '../../components/transaction/TransactionList';
import EmptyPlacholder from '../../components/EmptyPlacholder';

const SearchScreen = () => {

    const {
        topSpace,
        search,
        data,
        allData,
        loading,
        pagination,
        transactions,

        setSearch,
        fetchFilterdTransactions,
        handleTransactionPagination,
        handleAddTransactionPress,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: topSpace }]}
            behavior={iOS_Device ? 'padding' : 'height'}
        >
            <ScreenHeader title={'Search'} />
            <View style={{ paddingHorizontal: ResponsiveSizeWp(20), width: '100%', }}>
                <Searchbar
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <TransactionList
                data={data}
                animated
                onScroll={useCallback(async (e) => {
                    const yOffset = e.nativeEvent.contentOffset.y;
                    const height = e.nativeEvent.layoutMeasurement.height;
                    const contentHeight = e.nativeEvent.contentSize.height;

                    const isCloseToBottom = height + yOffset >= contentHeight - ResponsiveSizeWp(20);

                    if (isCloseToBottom && !loading) {
                        if (search?.trim() !== '') fetchFilterdTransactions(search);
                        else { handleTransactionPagination() }
                    }
                }, [loading, search, fetchFilterdTransactions, handleTransactionPagination])}
                contentContainerStyle={styles.listContentContainerStyle}
                loading={loading}
                ListFooterComponent={
                    (search?.trim()?.length === 0 && transactions?.pagination?.hasNextPage === true || (search?.trim()?.length > 0 && (pagination === undefined || pagination?.hasNextPage === true))) &&
                    <View style={styles.loaderContainer}>
                        {loading && <ActivityIndicator size={'small'} color={COLOR.SECONDARY} />}
                    </View>
                }
                listEmptyPlaceholder={
                    <EmptyPlacholder
                        icon={
                            search?.trim() === '' ?
                                ({
                                    icon: 'FontAwesome6',
                                    name: 'money-bill-transfer',
                                    size: ResponsiveSizeWp(23),
                                })
                                :
                                ({
                                    icon: 'MaterialIcons',
                                    name: 'search-off',
                                    size: ResponsiveSizeWp(35),
                                })
                        }
                        message={search?.trim() === '' ? `You don't have any transactions yet.\nStart by adding your first one.` : `No transactions found for "${search?.trim()}"`}
                        actionText={search?.trim() === '' ? (allData?.length <= 0 && `Add Transaction`) : `Clear Search`}
                        action={search?.trim() === '' ? handleAddTransactionPress : () => setSearch('')}
                    />
                }

            />
        </KeyboardAvoidingView>
    )
}

export default SearchScreen