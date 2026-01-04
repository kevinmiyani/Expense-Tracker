import { useState } from "react";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { setUserDataInRedux } from "../../redux/UserData/UserDataAction";
import { useDispatch } from "react-redux";
import { removeAuthIDFromRedux, setAuthIDInRedux } from "../../redux/Authentication/AuthAction";
import { googleLoginAPI } from "../../api/utils";
import { parseApiResponse } from "../../api/helper";
import { showToast } from "../../helpers/helper-functions";
import { setBiometricsInRedux } from "../../redux/Biometrics/BiometricsAction";

export const useGoogleAuth = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const googleAuth = async () => {
        try {
            setLoading(true);
            await GoogleSignin.signOut();
            await GoogleSignin.hasPlayServices();
            const googleRes = await GoogleSignin.signIn().catch(console.log);
            const { user } = googleRes?.data ?? {};

            if (!user) return setLoading(false);

            const body = {};

            body['name'] = user?.name ?? '';
            body['image'] = user?.photo ?? '';
            body['email'] = user?.email ?? '';

            const res = await googleLoginAPI(body);
            const { isValidApiResponse, apiResponseData, apiResponseMessage, data } = parseApiResponse(res);

            if (isValidApiResponse) {
                if (apiResponseData) {
                    data?.token && dispatch(setAuthIDInRedux(data?.token));
                    apiResponseData && dispatch(setUserDataInRedux(apiResponseData));
                    dispatch(setBiometricsInRedux(true));
                } else {
                    showToast(apiResponseMessage);
                }
            } else {
                showToast(apiResponseMessage);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const logout = async () => {
        dispatch(removeAuthIDFromRedux());
        await GoogleSignin.signOut();
    }

    return { loading, googleAuth, logout }
}