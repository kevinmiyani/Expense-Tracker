import { useSelector } from "react-redux"

export const getFromReducer = (reducer) => {
    const data = useSelector(state => state[reducer]);
    return data;
}

export const reducers = {
    AuthReducer: 'AuthReducer',
    UserDataReducer: 'UserDataReducer',
    FriendListReducer: 'FriendListReducer',
    WalletsReducer: 'WalletsReducer',
    BalancesReducer: 'BalancesReducer',
    TransactionsReducer: 'TransactionsReducer',
    StatisticsGraphReducer: 'StatisticsGraphReducer',
    StatisticsTransactionsReducer: 'StatisticsTransactionsReducer',
    StatisticsFilterReducer: 'StatisticsFilterReducer',
    IncomesGraphReducer: 'IncomesGraphReducer',
    ExpensesGraphReducer: 'ExpensesGraphReducer',
    BiometricsReducer: 'BiometricsReducer',
    CalendarDataReducer: 'CalendarDataReducer',
    TransactionRequestsReducer: 'TransactionRequestsReducer',
}