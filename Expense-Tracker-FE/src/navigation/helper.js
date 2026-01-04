import { useRoute } from "@react-navigation/native";

export const Screens = {
    LoginScreen: 'Login Screen',
    HomeTabs: 'Home Tabs',
    HomeScreen: 'Home Screen',
    StatisticsScreen: 'Statistics Screen',
    CalendarScreen: 'Calendar Screen',
    WalletsScreen: 'Wallets Screen',
    WalletInfoScreen: 'Wallet Info Screen',
    SearchScreen: 'Search Screen',
    TransactionRequestsScreen: 'Transaction Requests Screen',
    ProfileScreen: 'Profile Screen',
    FriendsScreen: 'Friends Screen',
    ReportScreen: 'Reports Screen',
    SettingsScreen: 'Settings Screen',
    UserInfoScreen: 'User Info Screen',
    ManageWalletScreen: 'Manage Wallet Screen',
    ManageTransactionScreen: 'Manage Transaction Screen',
    ManageTransactionRequestScreen: 'Manage Transaction Request Screen',
    TransactionDetailScreen: 'Transaction Detail Screen',
}

export const navigationToNavigate = (navigation, screen, params = {}) => {
    return navigation.navigate(screen, params);
}

export const navigationToReplace = (navigation, screen, params = {}) => {
    return navigation.replace(screen, params);
}

export const navigationToReset = (navigation, screen) => {
    return navigation.reset({
        index: 0,
        routes: [{ name: screen }],
    });
}

export const useParams = () => {
    return useRoute()?.params ?? {};
}