import { useCallback, useRef, useState } from "react";
import { COLOR } from "../../helpers/colors";
import { useTopPadding } from "../../helpers/responsive";
import { useParams } from "../../navigation/helper";
import Share from 'react-native-share';
import { useTransactionAPI } from "../../hooks/transaction/useTransactionAPI";
import { useNavigation } from "@react-navigation/native";
import { TRANSACTION_MODES } from "../../helpers/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { useClipboard } from "../../hooks/ui/useClipboard";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const { copyText } = useClipboard();
    const { data } = useParams();
    const currentUserId = getFromReducer(reducers.UserDataReducer)?._id;
    const _container = useRef();
    const { loading, alertData, alertVisibility, handleModalDissmiss, removeTransaction, handleEditPress } = useTransactionAPI(data);
    const colors = [];

    const actionNotAllowed = data?.mode === TRANSACTION_MODES[1].id && data?.splitWith?.filter(split => split?._id !== currentUserId)?.some(split => split?.completed === true);

    if (data?.fromWallet && data?.fromWalletInfo?.transactionOp) colors.push(data?.fromWalletInfo?.transactionOp === '+' ? COLOR.SECONDARY_LIGHT : COLOR.TOMETO_LIGHT);
    if (data?.wallet && data?.walletInfo?.transactionOp) colors.push(data?.walletInfo?.transactionOp === '+' ? COLOR.SECONDARY_LIGHT : COLOR.TOMETO_LIGHT);

    // UseStates
    const [confirmationVisible, setConfirmationVisibility] = useState(false);


    // UseEffects


    // Methods
    const handleSharePress = async () => {
        _container?.current?.capture({
            format: "jpg",
            quality: 1,
        }).then(
            async (uri) => {
                await Share.open({ url: uri, }).catch(console.log);
            },
            (error) => {
                console.log("Oops, snapshot failed", error);
            }
        )
    }

    const handleCopyPress = () => {
        copyText(data?.transactionId);
    }

    const handleDeletePress = useCallback(async () => {
        setConfirmationVisibility(true);
    }, [data])

    const handleConfirmationPress = useCallback(async () => {
        setConfirmationVisibility(false);
        setTimeout(async () => {
            const transactionRemoved = await removeTransaction();
            if (transactionRemoved === true && navigation.canGoBack()) navigation?.goBack();
        }, 500);
    }, [data])

    const handleConfirmationDissmiss = useCallback(async () => {
        setConfirmationVisibility(false);
    }, [data])

    return {
        _container,
        topSpace,
        data,
        colors,
        loading,
        alertData,
        alertVisibility,
        confirmationVisible,
        actionNotAllowed,

        handleModalDissmiss,
        handleSharePress,
        handleCopyPress,
        handleDeletePress,
        handleEditPress,
        handleConfirmationPress,
        handleConfirmationDissmiss,
    };
}

export default useScreenHooks