import { useCallback, useEffect, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import WalletCard from "./components/WalletCard";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../../navigation/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { formateAmount } from "../../helpers/helper-functions";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const wallets = getFromReducer(reducers.WalletsReducer);
    const balances = getFromReducer(reducers.BalancesReducer);
    const balance = formateAmount(balances?.totalBalance ?? 0);

    // UseStates
    const [data, setData] = useState(wallets);

    // UseEffects
    useEffect(() => {
        setData(wallets);
    }, [wallets])

    // Methods
    const renderItem = useCallback(({ item }) => <WalletCard data={item} />, [data])

    const handleAddNewWallet = useCallback(() => { navigation.navigate(Screens.ManageWalletScreen) }, [])

    return {
        topSpace,
        balance,
        data,

        renderItem,
        handleAddNewWallet,
    };
}

export default useScreenHooks