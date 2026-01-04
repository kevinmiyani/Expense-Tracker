import { useCallback, useState, } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../../navigation/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { useTransactionPagination } from "../../utils/initialDataLoad";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const data = getFromReducer(reducers.TransactionsReducer);
    const userData = getFromReducer(reducers.UserDataReducer);
    const totalRequests = getFromReducer(reducers.TransactionRequestsReducer)?.pagination?.total;
    const { fetchTransactionsPage } = useTransactionPagination();

    // UseStates
    const [loading, setLoading] = useState(false);


    // UseEffects


    // Methods
    const handleProfilePress = useCallback(() => { navigation.navigate(Screens.ProfileScreen); }, [])
    const handleSearchPress = useCallback(() => { navigation.navigate(Screens.SearchScreen) }, [])
    const handleRequestsPress = useCallback(() => { navigation.navigate(Screens.TransactionRequestsScreen) }, [])
    const handleAddTransactionPress = useCallback(() => { navigation.navigate(Screens.ManageTransactionScreen) }, [])

    const handleTransactionPagination = useCallback(async () => {
        setLoading(true);
        await fetchTransactionsPage();
        setLoading(false);
    }, [fetchTransactionsPage, data])

    return {
        topSpace,
        userData,
        data,
        loading,
        totalRequests,

        handleProfilePress,
        handleSearchPress,
        handleRequestsPress,
        handleAddTransactionPress,
        handleTransactionPagination,
    };
}

export default useScreenHooks