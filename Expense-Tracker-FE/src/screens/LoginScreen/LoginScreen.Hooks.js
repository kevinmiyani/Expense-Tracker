import { useTopPadding } from "../../helpers/responsive";
import { useGoogleAuth } from "../../hooks/authentication/useGoogleAuth";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const { loading, googleAuth } = useGoogleAuth();

    // UseStates


    // UseEffects


    // Methods


    return {
        topSpace,
        loading,

        googleAuth,
    };
}

export default useScreenHooks