import { useCallback, useEffect, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { useParams } from "../../navigation/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { getDueBalanceByUserAPI, getFriendDataByIdAPI } from "../../api/utils";
import { parseApiResponse, sockets } from "../../api/helper";
import socketServices from "../../api/socket";
import { useSocketContext } from "../../components/socket/SocketContext";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const authToken = getFromReducer(reducers.AuthReducer);
    const currentUserId = getFromReducer(reducers.UserDataReducer)?._id;
    const { socketConnected } = useSocketContext();

    const { data: userInfo } = useParams();

    // UseStates
    const [userData, setUserData] = useState(userInfo);

    // UseEffects
    useEffect(() => {
        if (userInfo?.uniqueId) setUserData(pre => ({ ...pre, ...userInfo }));
        else fetchUserData(userInfo?._id);

        fetchDueBalanceData(userInfo?._id);
    }, [userInfo?.uniqueId])

    useEffect(() => {
        socketServices.emit(sockets.DueTransaction.join, `${currentUserId}-${userInfo?._id}`);
        if (socketConnected) socketServices.on(sockets.DueTransaction.balance, () => { fetchDueBalanceData(userInfo?._id) })

        return () => {
            socketServices.emit(sockets.DueTransaction.leave, `${currentUserId}-${userInfo?._id}`);
            socketServices.removeListener(sockets.DueTransaction.balance);
        }
    }, [userInfo?._id, currentUserId, socketConnected])

    // Methods
    const fetchUserData = useCallback(async (id) => {
        try {
            const res = await getFriendDataByIdAPI(authToken, id);
            const { isValidApiResponse, apiResponseData } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) setUserData(pre => ({ ...pre, ...apiResponseData }));
        } catch (error) {
            console.log('fetchUserData: ', error);
            setUserData(pre => ({ ...pre, ...userInfo }));
        }
    }, [authToken, userInfo])

    const fetchDueBalanceData = useCallback(async (id) => {
        try {
            const res = await getDueBalanceByUserAPI(authToken, id);
            const { isValidApiResponse, apiResponseData } = parseApiResponse(res);

            if (isValidApiResponse && apiResponseData) setUserData(pre => ({ ...pre, ...apiResponseData }));
        } catch (error) {
            console.log('fetchDueBalanceData: ', error);
            setUserData(pre => ({ ...pre, ...userInfo }));
        }
    }, [authToken, userInfo])

    return {
        topSpace,
        userData,
    };
}

export default useScreenHooks