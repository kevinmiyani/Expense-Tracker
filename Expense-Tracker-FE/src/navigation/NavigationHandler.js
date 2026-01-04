import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import { Screens } from './helper';
import TabBar from './bottom-tab/TabBar';
import SearchScreen from '../screens/SearchScreen/SearchScreen';
import ManageWalletScreen from '../screens/ManageWalletScreen/ManageWalletScreen';
import ManageTransactionScreen from '../screens/ManageTransactionScreen/ManageTransactionScreen';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { removeWalletsFromRedux } from '../redux/Wallets/WalletsAction';
import { removeBalancesFromRedux } from '../redux/Balances/BalancesAction';
import { removeTransactionsFromRedux } from '../redux/Transactions/TransactionsAction';
import { removeUserDataFromRedux } from '../redux/UserData/UserDataAction';
import { initialDataLoad } from '../utils/initialDataLoad';
import ConnectionIndicatior from '../components/socket/ConnectionIndicatior';
import TransactionDetailScreen from '../screens/TransactionDetailScreen/TransactionDetailScreen';
import { removeStatisticsGraphFromRedux } from '../redux/StatisticsGraph/StatisticsGraphAction';
import { removeStatisticsTransactionsFromRedux } from '../redux/StatisticsTransactions/StatisticsTransactionsAction';
import { removeFriendListFromRedux } from '../redux/FriendList/FriendListAction';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import UserInfoScreen from '../screens/UserInfoScreen/UserInfoScreen';
import FriendsScreen from '../screens/FriendsScreen/FriendsScreen';
import { removeExpensesGraphReducerFromRedux } from '../redux/ExpensesGraph/ExpensesGraphAction';
import ReportScreen from '../screens/ReportScreen/ReportScreen';
import { removeBiometricsFromRedux } from '../redux/Biometrics/BiometricsAction';
import SettingsScreen from '../screens/SettingsScreen/SettingsScreen';
import { iOS_Device } from '../helpers/responsive';
import WalletInfoScreen from '../screens/WalletInfoScreen/WalletInfoScreen';
import { removeIncomesGraphFromRedux } from '../redux/IncomesGraph/IncomesGraphAction';
import { removeCalendarDataFromRedux } from '../redux/CalendarData/CalendarDataAction';
import { removeTransactionRequestsFromRedux } from '../redux/TransactionRequests/TransactionRequestsAction';
import TransactionRequestsScreen from '../screens/TransactionRequestsScreen/TransactionRequestsScreen';
import ManageTransactionRequestScreen from '../screens/ManageTransactionRequestScreen/ManageTransactionRequestScreen';

const Stack = createStackNavigator();

export const AuthStack = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(removeExpensesGraphReducerFromRedux());
        dispatch(removeIncomesGraphFromRedux());
        dispatch(removeCalendarDataFromRedux());
        dispatch(removeStatisticsGraphFromRedux());
        dispatch(removeStatisticsTransactionsFromRedux());
        dispatch(removeUserDataFromRedux());
        dispatch(removeFriendListFromRedux());
        dispatch(removeWalletsFromRedux());
        dispatch(removeBalancesFromRedux());
        dispatch(removeBiometricsFromRedux());
        dispatch(removeTransactionsFromRedux());
        dispatch(removeTransactionRequestsFromRedux());
    }, [])

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                autoHideHomeIndicator: true,
                gestureEnabled: true,
                gestureDirection: 'horizontal',
            }}
            initialRouteName={Screens.LoginScreen}
        >
            <Stack.Screen name={Screens.LoginScreen} component={LoginScreen} />
        </Stack.Navigator>
    );
}
export const HomeStack = () => {
    const { socketConnected } = initialDataLoad();

    return (
        <>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                    autoHideHomeIndicator: true,
                    gestureEnabled: true,
                    gestureDirection: 'horizontal',
                }}
                initialRouteName={Screens.HomeTabs}
            >
                <Stack.Screen name={Screens.HomeTabs} component={TabBar} />
                <Stack.Screen name={Screens.SearchScreen} component={SearchScreen} />
                <Stack.Screen name={Screens.TransactionRequestsScreen} component={TransactionRequestsScreen} />
                <Stack.Screen name={Screens.ProfileScreen} component={ProfileScreen} />
                <Stack.Screen name={Screens.FriendsScreen} component={FriendsScreen} />
                <Stack.Screen name={Screens.ReportScreen} component={ReportScreen} options={{ gestureEnabled: iOS_Device, }} />
                <Stack.Screen name={Screens.SettingsScreen} component={SettingsScreen} />
                <Stack.Screen name={Screens.UserInfoScreen} component={UserInfoScreen} options={{ gestureEnabled: iOS_Device, }} />
                <Stack.Screen name={Screens.WalletInfoScreen} component={WalletInfoScreen} />
                <Stack.Screen name={Screens.ManageWalletScreen} component={ManageWalletScreen} />
                <Stack.Screen name={Screens.ManageTransactionScreen} component={ManageTransactionScreen} />
                <Stack.Screen name={Screens.ManageTransactionRequestScreen} component={ManageTransactionRequestScreen} />
                <Stack.Screen name={Screens.TransactionDetailScreen} component={TransactionDetailScreen} />
            </Stack.Navigator>
            <ConnectionIndicatior connected={socketConnected} />
        </>
    );
}