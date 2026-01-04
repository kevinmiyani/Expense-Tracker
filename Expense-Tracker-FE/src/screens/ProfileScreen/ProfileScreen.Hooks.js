import { useCallback, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { useGoogleAuth } from "../../hooks/authentication/useGoogleAuth";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../../navigation/helper";

const useScreenHooks = () => {

    // Variables
    const navigation = useNavigation();
    const topSpace = useTopPadding();
    const { logout } = useGoogleAuth();

    // UseStates
    const [logoutConfirmationVisible, setLogoutConfirmationVisible] = useState(false);


    // UseEffects


    // Methods
    const handleFriendsPress = useCallback(() => { navigation.navigate(Screens.FriendsScreen) }, [])
    const handleReportPress = useCallback(() => { navigation.navigate(Screens.ReportScreen) }, [])
    const handleSettingsPress = useCallback(() => { navigation.navigate(Screens.SettingsScreen) }, [])
    const handleLogoutPress = useCallback(() => { setLogoutConfirmationVisible(true); }, [])
    const handleLogoutConfirmation = useCallback(() => { handleLogoutDismiss(); logout(); }, [logout])
    const handleLogoutDismiss = useCallback(() => { setLogoutConfirmationVisible(false); }, [])

    return {
        topSpace,
        logoutConfirmationVisible,

        handleFriendsPress,
        handleReportPress,
        handleSettingsPress,
        handleLogoutPress,
        handleLogoutConfirmation,
        handleLogoutDismiss,
    };
}

export default useScreenHooks