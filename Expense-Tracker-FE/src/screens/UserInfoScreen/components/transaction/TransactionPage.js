import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import TransactionList from './TransactionList';
import { ResponsiveSizeWp } from '../../../../helpers/responsive';
import EmptyPlacholder from '../../../../components/EmptyPlacholder';
import { getFromReducer, reducers } from '../../../../redux/helper';
import { parseApiResponse } from '../../../../api/helper';
import { getTransactionListForFriendByUserAPI } from '../../../../api/utils';

const TransactionPage = ({
    friendId,
    name,
}) => {
    const authToken = getFromReducer(reducers.AuthReducer);
    const pagination = useRef({});

    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
        if (authToken) fetchInitialData();
    }, [authToken])

    const fetchInitialData = useCallback(async () => {
        try {
            setLoading(true);
            const res = await getTransactionListForFriendByUserAPI(authToken, friendId, 1);
            const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) {
                setData(apiResponseData);
                pagination.current = data?.pagination;
            }
        } catch (error) {
            console.log('fetchInitialData: ', error);
        } finally {
            setLoading(false);
        }
    }, [authToken, friendId])

    const handlePagination = useCallback(async () => {
        try {
            setLoading(true);
            if (pagination?.current?.hasNextPage && pagination?.current?.page + 1 <= pagination?.current?.totalPages) {
                const page = pagination?.current?.page + 1;

                const res = await getTransactionListForFriendByUserAPI(authToken, friendId, page);
                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        setData(apiResponseData);
                    } else {
                        pagination.current = data?.pagination;
                        setData(pre => ([...pre, ...apiResponseData]));
                    }
                }
            }
        } catch (error) {
            console.log('handlePagination: ', error);
        } finally {
            setLoading(false);
        }
    }, [data, friendId, authToken])

    return (
        <TransactionList
            data={data}
            animated
            loading={loading}
            showFooter={pagination?.current?.hasNextPage}
            onScroll={useCallback(async (e) => {
                const yOffset = e.nativeEvent.contentOffset.y;
                const height = e.nativeEvent.layoutMeasurement.height;
                const contentHeight = e.nativeEvent.contentSize.height;

                const isCloseToBottom = height + yOffset >= contentHeight - ResponsiveSizeWp(20);

                if (isCloseToBottom && !loading) { handlePagination() }
            }, [loading, handlePagination])}
            contentContainerStyle={{ paddingBottom: ResponsiveSizeWp(20) }}
            listEmptyPlaceholder={
                !loading &&
                <EmptyPlacholder
                    icon={{
                        icon: 'FontAwesome6',
                        name: 'money-bill-transfer',
                        size: ResponsiveSizeWp(23),
                    }}
                    message={`You don't any transactions with\n${name}`}
                />
            }
        />
    )
}

export default memo(TransactionPage)