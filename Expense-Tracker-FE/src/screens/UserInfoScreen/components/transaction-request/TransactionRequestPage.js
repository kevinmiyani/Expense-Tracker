import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ResponsiveSizeWp } from '../../../../helpers/responsive';
import EmptyPlacholder from '../../../../components/EmptyPlacholder';
import { getFromReducer, reducers } from '../../../../redux/helper';
import { parseApiResponse, sockets } from '../../../../api/helper';
import { getTransactionRequestListForFriendByUserAPI } from '../../../../api/utils';
import TransactionRequestList from './TransactionRequestList';
import socketServices from '../../../../api/socket';
import { useSocketContext } from '../../../../components/socket/SocketContext';

const TransactionRequestPage = ({
    friendId,
    name,
}) => {
    const authToken = getFromReducer(reducers.AuthReducer);
    const pagination = useRef({});
    const { socketConnected } = useSocketContext();

    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
        if (authToken) fetchInitialData();
    }, [authToken])

    useEffect(() => {
        if (socketConnected) socketServices.on(sockets.DueTransaction.change, fetchInitialData)
        return () => { socketServices.removeListener(sockets.DueTransaction.change); }
    }, [socketConnected])

    const fetchInitialData = useCallback(async () => {
        try {
            setLoading(true);
            const res = await getTransactionRequestListForFriendByUserAPI(authToken, friendId, 1);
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

                const res = await getTransactionRequestListForFriendByUserAPI(authToken, friendId, page);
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
        <TransactionRequestList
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
                    message={`You don't any transaction requests with\n${name}`}
                />
            }
        />
    )
}

export default memo(TransactionRequestPage)