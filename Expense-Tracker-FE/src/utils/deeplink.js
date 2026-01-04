import { useEffect } from "react"
import { Linking } from "react-native";
import { getFromReducer, reducers } from "../redux/helper";
import { parseApiResponse } from "../api/helper";
import { getFriendDataByIdAPI } from "../api/utils";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../navigation/helper";

export const regexUserLink = /\/share\/u-([^/?#]+)/;

export const deeplink = () => {
    const navigation = useNavigation();
    const authToken = getFromReducer(reducers.AuthReducer);
    const userUniqueId = getFromReducer(reducers.UserDataReducer)?.uniqueId;

    useEffect(() => {
        // When the app is opened from a deep link
        Linking.getInitialURL().then((url) => {
            if (url) handleDeepLink(url);
        });

        // When the app is already open and a new link is received
        const subscription = Linking.addEventListener("url", ({ url }) => {
            handleDeepLink(url);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    const handleDeepLink = async (link) => {
        if (link) {
            const match = link.match(regexUserLink);
            if (match) {
                const id = match[1];
                handleUserInfoLink(id);
            }
        }
    }

    const handleUserInfoLink = async (id) => {
        try {
            if (id === userUniqueId) return console.log('Current User');

            const res = await getFriendDataByIdAPI(authToken, id);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) navigation.navigate(Screens.UserInfoScreen, { data: apiResponseData });
        } catch (error) {
            console.log('handleUserInfoLink: ', error);
        }
    }
}