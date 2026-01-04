import { useCallback, useEffect, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { useParams } from "../../navigation/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { parseApiResponse } from "../../api/helper";
import { getTransactionListByWalletAPI } from "../../api/utils";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const authToken = getFromReducer(reducers.AuthReducer);
    const { data: walletInfo } = useParams();
    const walletId = walletInfo?._id;


    // UseStates
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({});


    // UseEffects
    useEffect(() => {
        fetchTransactions();
    }, [walletInfo])


    // Methods
    const fetchTransactions = useCallback(async () => {
        try {
            setLoading(true);
            const res = await getTransactionListByWalletAPI(authToken, walletId, 1);
            const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) setData({ data: apiResponseData, pagination: data?.pagination });
        } catch (error) {
            console.log('fetchTransactions: ', error);
        } finally {
            setLoading(false);
        }
    }, [authToken, walletId])

    const fetchTransactionsPage = useCallback(async () => {
        try {
            const pagination = data?.pagination;

            if (pagination?.hasNextPage && pagination?.page + 1 <= pagination?.totalPages) {
                const page = pagination?.page + 1;

                const res = await getTransactionListByWalletAPI(authToken, walletId, page);

                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        setData({ data: apiResponseData, pagination: data?.pagination });
                    } else {
                        setData(pre => {
                            const oldData = pre?.data;
                            const newData = apiResponseData;
                            return { data: [...oldData, ...newData], pagination: data?.pagination }
                        });
                    }
                }
            }
        } catch (error) {
            console.log('fetchTransactionsPage: ', error);
        }
    }, [authToken, data, walletId])

    const handleTransactionPagination = useCallback(async () => {
        setLoading(true);
        await fetchTransactionsPage();
        setLoading(false);
    }, [fetchTransactionsPage, data])

    return {
        topSpace,
        walletInfo,
        loading,
        data,

        handleTransactionPagination,
    };
}

export default useScreenHooks