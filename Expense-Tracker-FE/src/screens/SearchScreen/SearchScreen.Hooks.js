import { useCallback, useEffect, useRef, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { getFromReducer, reducers } from "../../redux/helper";
import { transactionSearchByUserAPI } from "../../api/utils";
import { parseApiResponse } from "../../api/helper";
import { useTransactionPagination } from "../../utils/initialDataLoad";
import { Screens, useParams } from "../../navigation/helper";
import { useNavigation } from "@react-navigation/native";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const transactions = getFromReducer(reducers.TransactionsReducer);
    const allData = transactions?.data;
    const { category } = useParams();
    const authToken = getFromReducer(reducers.AuthReducer);
    const debouceId = useRef('');
    const { fetchTransactionsPage } = useTransactionPagination();

    // UseStates
    const [search, setSearch] = useState('');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState(undefined);

    // UseEffects
    useEffect(() => { setData(allData) }, [allData])

    useEffect(() => {
        setSearch(category?.label || '');
    }, [category?.label])

    useEffect(() => {
        handleSearch(search);
    }, [search])

    useEffect(() => {
        setData(allData);
        setPagination(undefined);
    }, [allData])

    // Methods
    const handleSearch = useCallback((keyword) => {
        setData([]);
        setPagination(undefined);
        setLoading(true);
        if (debouceId.current) clearTimeout(debouceId.current);
        if (keyword?.trim()?.length > 0) {
            debouceId.current = setTimeout(() => {
                fetchFilterdTransactions(keyword?.trim());
            }, 1000);
        } else {
            setData(allData);
            setLoading(false);
        }
    }, [allData, debouceId, search])

    const fetchFilterdTransactions = useCallback(async (keyword) => {
        try {
            setLoading(true);
            if (pagination === undefined || (pagination?.hasNextPage && pagination?.page + 1 <= pagination?.totalPages)) {
                const page = typeof (pagination?.page) === 'number' ? pagination?.page + 1 : 1;
                const res = await transactionSearchByUserAPI(authToken, page, { keyword: keyword?.toString()?.trim(), });
                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);
                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        setData(apiResponseData);
                    } else {
                        setData(pre => [...pre, ...apiResponseData]);
                    }
                    setPagination(data?.pagination);
                }
            }
        } catch (error) {
            setPagination(undefined);
            console.log('fetchTransactions: ', error);
        } finally {
            setLoading(false);
        }
    }, [authToken, search, debouceId, pagination])

    const handleTransactionPagination = useCallback(async () => {
        setLoading(true);
        await fetchTransactionsPage();
        setLoading(false);
    }, [fetchTransactionsPage, allData])

    const handleAddTransactionPress = useCallback(() => { navigation.navigate(Screens.ManageTransactionScreen) }, [])


    return {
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
    };
}

export default useScreenHooks