import { useCallback, useEffect } from "react"
import { getFromReducer, reducers } from "../redux/helper"
import { getBalanceByUserAPI, getExpenseGraphBetweenDatesByUserAPI, getFriendsListAPI, getIncomeGraphBetweenDatesByUserAPI, getTransactionGraphBetweenDatesByUserAPI, getTransactionListByUserAPI, getTransactionRequestListByUserAPI, getTransactionsBetweenDatesByUserAPI, getTransactionsByMonthAPI, getUserDataAPI, getWalletListByUserAPI } from "../api/utils";
import { parseApiResponse, sockets } from "../api/helper";
import { useDispatch } from "react-redux";
import { setTransactionsInRedux } from "../redux/Transactions/TransactionsAction";
import { setBalancesInRedux } from "../redux/Balances/BalancesAction";
import { setWalletsInRedux } from "../redux/Wallets/WalletsAction";
import socketServices from "../api/socket";
import { useSocketContext } from "../components/socket/SocketContext";
import { useNetInfo } from "@react-native-community/netinfo";
import { STATISTICS_FILTERS } from "../helpers/helper";
import { setStatisticsTransactionsInRedux } from "../redux/StatisticsTransactions/StatisticsTransactionsAction";
import { setStatisticsFilterInRedux } from "../redux/StatisticsFilter/StatisticsFilterAction";
import { setStatisticsGraphInRedux } from "../redux/StatisticsGraph/StatisticsGraphAction";
import { setUserDataInRedux } from "../redux/UserData/UserDataAction";
import { setFriendListInRedux } from "../redux/FriendList/FriendListAction";
import { deeplink } from "./deeplink";
import { setExpensesGraphReducernRedux } from "../redux/ExpensesGraph/ExpensesGraphAction";
import { useBiometrics } from "../hooks/security/useBiometrics";
import { setIncomesGraphInRedux } from "../redux/IncomesGraph/IncomesGraphAction";
import { setCalendarDataInRedux } from "../redux/CalendarData/CalendarDataAction";
import { setTransactionRequestsInRedux } from "../redux/TransactionRequests/TransactionRequestsAction";

export const useTransactionPagination = () => {
    const dispatch = useDispatch();
    const authToken = getFromReducer(reducers.AuthReducer);
    const transactions = getFromReducer(reducers.TransactionsReducer);

    const fetchTransactionsPage = useCallback(async () => {
        try {
            const pagination = transactions?.pagination;
            if (pagination?.hasNextPage && pagination?.page + 1 <= pagination?.totalPages) {
                const page = pagination?.page + 1;

                const res = await getTransactionListByUserAPI(authToken, page);
                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        dispatch(setTransactionsInRedux({ data: apiResponseData, pagination: data?.pagination }))
                    } else {
                        const oldData = transactions?.data;
                        const newData = apiResponseData;
                        dispatch(setTransactionsInRedux({ data: [...oldData, ...newData], pagination: data?.pagination }))
                    }
                }
            }
        } catch (error) {
            console.log('fetchTransactions: ', error);
        }
    }, [authToken, transactions])

    return { fetchTransactionsPage }
}

export const useTransactionRequestPagination = () => {
    const dispatch = useDispatch();
    const authToken = getFromReducer(reducers.AuthReducer);
    const transactions = getFromReducer(reducers.TransactionRequestsReducer);

    const fetchTransactionRequestsPage = useCallback(async () => {
        try {
            const pagination = transactions?.pagination;
            if (pagination?.hasNextPage && pagination?.page + 1 <= pagination?.totalPages) {
                const page = pagination?.page + 1;

                const res = await getTransactionRequestListByUserAPI(authToken, page);
                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        dispatch(setTransactionRequestsInRedux({ data: apiResponseData, pagination: data?.pagination }))
                    } else {
                        const oldData = transactions?.data;
                        const newData = apiResponseData;
                        dispatch(setTransactionRequestsInRedux({ data: [...oldData, ...newData], pagination: data?.pagination }))
                    }
                }
            }
        } catch (error) {
            console.log('fetchTransactionRequestsPage: ', error);
        }
    }, [authToken, transactions])

    return { fetchTransactionRequestsPage }
}

export const useStatisticsTransactionPagination = () => {
    const dispatch = useDispatch();
    const authToken = getFromReducer(reducers.AuthReducer);
    const statisticsFilter = getFromReducer(reducers.StatisticsFilterReducer);
    const transactions = getFromReducer(reducers.StatisticsTransactionsReducer);

    const fetchTransactionsPage = useCallback(async () => {
        try {
            const pagination = transactions?.pagination;

            if (pagination?.hasNextPage && pagination?.page + 1 <= pagination?.totalPages) {
                const page = pagination?.page + 1;

                const res = await getTransactionsBetweenDatesByUserAPI(authToken, page, statisticsFilter);

                const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

                if (isValidApiResponse && apiResponseData) {
                    if (page === 1) {
                        dispatch(setStatisticsTransactionsInRedux({ data: apiResponseData, pagination: data?.pagination }))
                    } else {
                        const oldData = transactions?.data;
                        const newData = apiResponseData;
                        dispatch(setStatisticsTransactionsInRedux({ data: [...oldData, ...newData], pagination: data?.pagination }))
                    }
                }
            }
        } catch (error) {
            console.log('fetchStatisticsTransactions: ', error);
        }
    }, [authToken, transactions])

    return { fetchTransactionsPage }
}

export const useCalendarData = () => {
    const dispatch = useDispatch();
    const authToken = getFromReducer(reducers.AuthReducer);

    const fetchCalendarData = useCallback(async (month) => {
        try {
            const res = await getTransactionsByMonthAPI(authToken, { month });
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) dispatch(setCalendarDataInRedux({ month, data: apiResponseData }));
        } catch (error) {
            console.log('fetchCalendarData: ', error);
        }
    }, [authToken])
    return { fetchCalendarData }
}

export const initialDataLoad = () => {
    const dispatch = useDispatch();
    const authToken = getFromReducer(reducers.AuthReducer);
    const biometrics = getFromReducer(reducers.BiometricsReducer);
    const statisticsFilter = getFromReducer(reducers.StatisticsFilterReducer);
    const calendarData = getFromReducer(reducers.CalendarDataReducer);
    const userId = getFromReducer(reducers.UserDataReducer)?._id;
    const { socketConnected, setSocketConnected } = useSocketContext();
    const { isConnected } = useNetInfo();
    const { fetchCalendarData } = useCalendarData();
    deeplink();

    const { showPrompt } = useBiometrics();

    useEffect(() => {
        if (authToken) {
            dispatch(setStatisticsFilterInRedux(STATISTICS_FILTERS[0]));
            fetchTransactions();
            fetchBalance();
            fetchWallets();
            fetchUserData();
            fetchFriendListData();
            fetchIncomeGraph();
            fetchExpenseGraph();
            fetchCalendarData(calendarData?.month);
            fetchTransactionRequests();
            if (biometrics) showPrompt({ loop: true });
        }
    }, [authToken])

    useEffect(() => {
        if (authToken && statisticsFilter) {
            fetchStatisticsGraph();
            fetchStatisticsTransactions();
        }
    }, [authToken, statisticsFilter])

    useEffect(() => {
        socketServices?.socket?.disconnect();
        setSocketConnected(false);
        if (userId && isConnected) socketServices.initializeSocket(undefined, userId, setSocketConnected);
    }, [userId, isConnected])

    useEffect(() => {
        if (userId && socketConnected) {
            socketServices?.on(sockets.UserDataChanges, fetchUserData);
            socketServices?.on(sockets.FriendListChanges, fetchFriendListData);

            socketServices?.on(sockets.TransactionChanges, () => {
                fetchTransactions();
                fetchStatisticsTransactions();
                fetchCalendarData(calendarData?.month);
            });

            socketServices?.on(sockets.TransactionRequestChanges, fetchTransactionRequests);

            socketServices?.on(sockets.BalanceChange, () => {
                fetchBalance();
                fetchStatisticsGraph();
            });

            socketServices?.on(sockets.ExpenseGraph, fetchExpenseGraph);
            socketServices?.on(sockets.IncomeGraph, fetchIncomeGraph);

            socketServices?.on(sockets.Wallet.Create, fetchWallets);
            socketServices?.on(sockets.Wallet.Update, fetchWallets);
            socketServices?.on(sockets.Wallet.Remove, fetchWallets);
        }

        return () => {
            socketServices?.removeListener(sockets.UserDataChanges);
            socketServices?.removeListener(sockets.FriendListChanges);
            socketServices?.removeListener(sockets.BalanceChange);
            socketServices?.removeListener(sockets.TransactionChanges);
            socketServices?.removeListener(sockets.ExpenseGraph);
            socketServices?.removeListener(sockets.IncomeGraph);
            socketServices?.removeListener(sockets.Wallet.Create);
            socketServices?.removeListener(sockets.Wallet.Update);
            socketServices?.removeListener(sockets.Wallet.Remove);
        }
    }, [socketConnected, userId, statisticsFilter])

    const fetchUserData = useCallback(async () => {
        try {
            const res = await getUserDataAPI(authToken);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) dispatch(setUserDataInRedux(apiResponseData))
        } catch (error) {
            console.log('fetchUserData: ', error);
        }
    }, [authToken])

    const fetchFriendListData = useCallback(async () => {
        try {
            const res = await getFriendsListAPI(authToken);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) dispatch(setFriendListInRedux(apiResponseData))
        } catch (error) {
            console.log('fetchFriendListData: ', error);
        }
    }, [authToken])

    const fetchBalance = useCallback(async () => {
        try {
            const res = await getBalanceByUserAPI(authToken);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) dispatch(setBalancesInRedux(apiResponseData))
        } catch (error) {
            console.log('fetchBalance: ', error);
        }
    }, [authToken])

    const fetchWallets = useCallback(async () => {
        try {
            const res = await getWalletListByUserAPI(authToken);
            const { isValidApiResponse, apiResponseData } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) dispatch(setWalletsInRedux(apiResponseData))
        } catch (error) {
            console.log('fetchWallets: ', error);
        }
    }, [authToken])

    const fetchTransactions = useCallback(async () => {
        try {
            const res = await getTransactionListByUserAPI(authToken, 1);
            const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) {
                dispatch(setTransactionsInRedux({ data: apiResponseData, pagination: data?.pagination }))
            }
        } catch (error) {
            console.log('fetchTransactions: ', error);
        }
    }, [authToken])

    const fetchTransactionRequests = useCallback(async () => {
        try {
            const res = await getTransactionRequestListByUserAPI(authToken, 1);
            const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) { dispatch(setTransactionRequestsInRedux({ data: apiResponseData, pagination: data?.pagination })) }
        } catch (error) {
            console.log('fetchTransactionRequests: ', error);
        }
    }, [authToken])

    const fetchStatisticsTransactions = useCallback(async () => {
        try {
            const res = await getTransactionsBetweenDatesByUserAPI(authToken, 1, statisticsFilter);
            const { isValidApiResponse, apiResponseData, data, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) {
                dispatch(setStatisticsTransactionsInRedux({ data: apiResponseData, pagination: data?.pagination }))
            }
        } catch (error) {
            console.log('fetchStatisticsTransactions: ', error);
        }
    }, [authToken, statisticsFilter])

    const fetchStatisticsGraph = useCallback(async () => {
        try {
            const res = await getTransactionGraphBetweenDatesByUserAPI(authToken, statisticsFilter);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) {
                dispatch(setStatisticsGraphInRedux(apiResponseData));
            }
        } catch (error) {
            console.log('fetchStatisticsGraph: ', error);
        }
    }, [authToken, statisticsFilter])

    const fetchExpenseGraph = useCallback(async () => {
        try {
            const res = await getExpenseGraphBetweenDatesByUserAPI(authToken, {});
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) dispatch(setExpensesGraphReducernRedux(apiResponseData));
        } catch (error) {
            console.log('fetchExpenseGraph: ', error);
        }
    }, [authToken])

    const fetchIncomeGraph = useCallback(async () => {
        try {
            const res = await getIncomeGraphBetweenDatesByUserAPI(authToken, {});
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) dispatch(setIncomesGraphInRedux(apiResponseData));
        } catch (error) {
            console.log('fetchIncomeGraph: ', error);
        }
    }, [authToken])

    return { socketConnected }
}