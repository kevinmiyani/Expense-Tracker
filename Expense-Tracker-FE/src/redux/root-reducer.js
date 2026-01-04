import { combineReducers } from "redux";
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { WalletsReducer } from "./Wallets/WalletsReducer";
import { BalancesReducer } from "./Balances/BalancesReducer";
import { TransactionsReducer } from "./Transactions/TransactionsReducer";
import { UserDataReducer } from "./UserData/UserDataReducer";
import { AuthReducer } from "./Authentication/AuthReducer";
import { StatisticsGraphReducer } from "./StatisticsGraph/StatisticsGraphReducer";
import { StatisticsTransactionsReducer } from "./StatisticsTransactions/StatisticsTransactionsReducer";
import { StatisticsFilterReducer } from "./StatisticsFilter/StatisticsFilterReducer";
import { reducers } from "./helper";
import { FriendListReducer } from "./FriendList/FriendListReducer";
import { ExpensesGraphReducer } from "./ExpensesGraph/ExpensesGraphReducer";
import { BiometricsReducer } from "./Biometrics/BiometricsReducer";
import { IncomesGraphReducer } from "./IncomesGraph/IncomesGraphReducer";
import { CalendarDataReducer } from "./CalendarData/CalendarDataReducer";
import { TransactionRequestsReducer } from "./TransactionRequests/TransactionRequestsReducer";

const confige = {
    key: 'root',
    storage: AsyncStorage,
    // whitelist: [], // Include
    blacklist: [reducers.StatisticsFilterReducer, reducers.CalendarDataReducer], // Exclude
};

const rootReducer = combineReducers({
    AuthReducer,
    WalletsReducer,
    BalancesReducer,
    TransactionsReducer,
    UserDataReducer,
    FriendListReducer,
    StatisticsGraphReducer,
    StatisticsTransactionsReducer,
    StatisticsFilterReducer,
    IncomesGraphReducer,
    ExpensesGraphReducer,
    BiometricsReducer,
    CalendarDataReducer,
    TransactionRequestsReducer,
})

export default persistRootReducer = persistReducer(confige, rootReducer);