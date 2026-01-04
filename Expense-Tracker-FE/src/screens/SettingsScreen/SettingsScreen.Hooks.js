import { useCallback, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { getFromReducer, reducers } from "../../redux/helper";
import { parseApiResponse } from "../../api/helper";
import { accountDeleteAPI } from "../../api/utils";
import { removeAuthIDFromRedux } from "../../redux/Authentication/AuthAction";
import { showToast } from "../../helpers/helper-functions";
import { useDispatch } from "react-redux";

const useScreenHooks = () => {

    // Variables
    const dispatch = useDispatch();
    const topSpace = useTopPadding();
    const authToken = getFromReducer(reducers.AuthReducer);
    const user = getFromReducer(reducers.UserDataReducer);

    // UseStates
    const [deleteAccountConfirmationVisible, setDeleteAccountConfirmationVisible] = useState(false);
    const [loading, setLoading] = useState(false);


    // UseEffects


    // Methods
    const handleAccountDeletePress = useCallback(() => { setDeleteAccountConfirmationVisible(true); }, [])

    const handleDeleteAccountConfirmation = useCallback(async () => {
        try {
            handleDeleteAccountDismiss();

            setLoading(true);

            const res = await accountDeleteAPI(authToken);

            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            setLoading(false);

            if (isValidApiResponse) dispatch(removeAuthIDFromRedux());
            showToast(apiResponseMessage);
        } catch (error) {
            console.log(`handleDeleteAccountConfirmation: ${error}`);
        } finally {
            setLoading(false);
        }
    }, [authToken])

    const handleDeleteAccountDismiss = useCallback(() => { setDeleteAccountConfirmationVisible(false); }, [])

    return {
        topSpace,
        user,
        loading,
        deleteAccountConfirmationVisible,

        handleAccountDeletePress,
        handleDeleteAccountConfirmation,
        handleDeleteAccountDismiss,
    };
}

export default useScreenHooks