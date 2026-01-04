import {
    ActivityIndicator,
    KeyboardAvoidingView,
    View,
} from 'react-native'
import React, { useCallback } from 'react'
import useScreenHooks from './TransactionRequestsScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import Searchbar from '../../components/Searchbar';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import { COLOR } from '../../helpers/colors';
import EmptyPlacholder from '../../components/EmptyPlacholder';
import TransactionRequestList from '../../components/transaction-request/TransactionRequestList';

const TransactionRequestsScreen = () => {

    const {
        topSpace,
        search,
        data,
        loading,
        pagination,
        transactionRequests,

        setSearch,
        fetchFilterdTransactionRequests,
        handleTransactionRequestPagination,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: topSpace }]}
            behavior={iOS_Device ? 'padding' : 'height'}
        >
            <ScreenHeader title={'Requests'} />

            <View style={{ paddingHorizontal: ResponsiveSizeWp(20), width: '100%', }}>
                <Searchbar
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <TransactionRequestList
                data={data}
                animated
                onScroll={useCallback(async (e) => {
                    const yOffset = e.nativeEvent.contentOffset.y;
                    const height = e.nativeEvent.layoutMeasurement.height;
                    const contentHeight = e.nativeEvent.contentSize.height;

                    const isCloseToBottom = height + yOffset >= contentHeight - ResponsiveSizeWp(20);

                    if (isCloseToBottom && !loading) {
                        if (search?.trim() !== '') fetchFilterdTransactionRequests(search);
                        else { handleTransactionRequestPagination() }
                    }
                }, [loading, search, fetchFilterdTransactionRequests, handleTransactionRequestPagination])}
                contentContainerStyle={styles.listContentContainerStyle}
                loading={loading}
                ListFooterComponent={
                    (search?.trim()?.length === 0 && transactionRequests?.pagination?.hasNextPage === true || (search?.trim()?.length > 0 && (pagination === undefined || pagination?.hasNextPage === true))) &&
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
                        message={search?.trim() === '' ? `You don't have any transaction requests yet.\nStart splitting with your friends!` : `No transaction request found for "${search?.trim()}"`}
                        actionText={search?.trim() !== '' && `Clear Search`}
                        action={search?.trim() !== '' && (() => setSearch(''))}
                    />
                }

            />
        </KeyboardAvoidingView>
    )
}

export default TransactionRequestsScreen