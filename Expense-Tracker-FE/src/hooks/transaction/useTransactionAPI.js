import { useNavigation } from "@react-navigation/native";
import { parseApiResponse } from "../../api/helper";
import { transactionRemoveAPI, transactionUpdateAPI } from "../../api/utils"
import { TRANSACTION_OPERATION, WALLETS_TYPES } from "../../helpers/helper";
import { formateAmount, showToast } from "../../helpers/helper-functions";
import { Screens } from "../../navigation/helper";
import { getFromReducer, reducers } from "../../redux/helper"
import { useCallback, useEffect, useState } from "react";

const showAlert = (action, message) => {
    let title = 'Transaction';

    switch (action) {
        case 'remove':
            title = `Remove Transaction`;
            break;
        case 'edit':
            title = `Edit Transaction`;
            break;
        case 'modify':
            title = `Modify Transaction`;
            break;
        default:
            break;
    }

    return { title, message };
}

const getOldAmount = (walletId, amount, oldWallet, oldFromWallet) => {
    switch (walletId) {
        case oldWallet?._id:
            return amount || 0;
        case oldFromWallet?._id:
            return amount || 0;
        default:
            return 0;
    }
}

export const useTransactionAPI = (data) => {
    const authToken = getFromReducer(reducers.AuthReducer);
    const wallets = getFromReducer(reducers.WalletsReducer);
    const navigation = useNavigation();

    const [alertVisibility, setAlertVisibility] = useState(false);
    const [alertData, setAlertData] = useState({
        title: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (alertVisibility === false) setAlertData({ title: '', message: '', });
    }, [alertVisibility])

    const isValidReverseTransaction = ({ oldName, oldType, wallet, newAmount = 0, oldAmount = 0, type = 'to', transType, reverse, action }) => {
        if (!wallet?.name) {
            const message = `Oops! Wallet **${oldName}${oldType !== WALLETS_TYPES[0].id ? ` (${WALLETS_TYPES.find(data => data.id === oldType)?.name})` : ``}** is not found to ${action} this transaction.`;
            setAlertData(showAlert(action, message));
            setAlertVisibility(true);
            return false;
        }
        const transactionOp = TRANSACTION_OPERATION[`${wallet?.type}-${type}-${transType}`];
        const balance = wallet?.balance ?? 0;
        const message = `Oops! Your wallet **${wallet?.name}${wallet?.type !== WALLETS_TYPES[0].id ? ` (${WALLETS_TYPES.find(data => data.id === wallet?.type)?.name})` : ``}** has **${formateAmount(balance + oldAmount)}** balance. Add at least **${formateAmount(newAmount - balance - oldAmount)}** to ${action} this transaction.`;
        if (reverse) {
            if (transactionOp !== '-' && newAmount > (balance + oldAmount)) {
                setAlertData(showAlert(action, message));
                setAlertVisibility(true);
                return false;
            }
        } else {
            if (transactionOp !== '+' && newAmount > (balance + oldAmount)) {
                setAlertData(showAlert(action, message));
                setAlertVisibility(true);
                return false;
            }
        }
        return true;
    }

    const isValidWallet = ({ oldName, oldType, wallet, action }) => {
        if (!wallet?.name) {
            const message = `Oops! Wallet **${oldName}${oldType !== WALLETS_TYPES[0].id ? ` (${WALLETS_TYPES.find(data => data.id === oldType)?.name})` : ``}** is not found to ${action} this transaction.`;
            setAlertData(showAlert(action, message));
            setAlertVisibility(true);
            return false;
        }
        return true;
    }

    const removeTransaction = async () => {
        try {
            const amount = parseFloat(data?.amount);
            const fromWallet = wallets.find(w => w?._id === data?.fromWallet);
            const wallet = wallets.find(w => w?._id === data?.wallet);
            const type = data?.type;

            const fromWalletInfo = data?.fromWalletInfo;
            const walletInfo = data?.walletInfo;

            if (type === 'self') {
                if (!isValidReverseTransaction({
                    wallet: fromWallet,
                    newAmount: amount,
                    type: 'from',
                    transType: wallet?.type,
                    reverse: true,
                    action: 'remove',
                    oldName: fromWalletInfo?.name,
                    oldType: fromWalletInfo?.type,
                })) return false;
                if (!isValidReverseTransaction({
                    wallet: wallet,
                    newAmount: amount,
                    type: 'to',
                    transType: fromWallet?.type,
                    reverse: true,
                    action: 'remove',
                    oldName: walletInfo?.name,
                    oldType: walletInfo?.type,
                })) return false;
            } else {
                if (!isValidReverseTransaction({
                    wallet: wallet,
                    newAmount: amount,
                    type: 'to',
                    transType: type,
                    reverse: true,
                    action: 'remove',
                    oldName: walletInfo?.name,
                    oldType: walletInfo?.type,
                })) return false;
            }

            setLoading(true);

            const res = await transactionRemoveAPI(authToken, data?._id);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            showToast(apiResponseMessage);
            setAlertVisibility(false);
            setLoading(false);

            return isValidApiResponse;
        } catch (error) {
            setLoading(false);
            console.log(`removeTransaction:`, error);
            return false
        }
    }

    const handleEditPress = useCallback(async () => {
        try {
            const type = data?.type;
            const fromWallet = wallets?.find(w => w?._id === data?.fromWallet);
            const wallet = wallets?.find(w => w?._id === data?.wallet);

            const fromWalletInfo = data?.fromWalletInfo;
            const walletInfo = data?.walletInfo;

            if (type === 'self') {
                if (!isValidWallet({
                    wallet: fromWallet,
                    action: 'modify',
                    oldName: fromWalletInfo?.name,
                    oldType: fromWalletInfo?.type,
                })) return false;
                if (!isValidWallet({
                    wallet: wallet,
                    action: 'modify',
                    oldName: walletInfo?.name,
                    oldType: walletInfo?.type,
                })) return false;
            } else {
                if (!isValidWallet({
                    wallet: wallet,
                    action: 'modify',
                    oldName: walletInfo?.name,
                    oldType: walletInfo?.type,
                })) return false;
            }
            navigation.navigate(Screens.ManageTransactionScreen, { oldData: data, isEditMode: true });
        } catch (error) {
            console.log(`handleEditPress: ${error}`);
        }
    }, [data])


    const modifyTransaction = async (newData) => {
        try {
            const oldAmount = parseFloat(data?.amount);
            const oldFromWallet = wallets.find(w => w?._id === data?.fromWallet);
            const oldWallet = wallets.find(w => w?._id === data?.wallet);
            const oldType = data?.type;

            const oldFromWalletInfo = data?.fromWalletInfo;
            const oldWalletInfo = data?.walletInfo;

            const amount = parseFloat(newData?.amount);
            const fromWallet = newData?.fromWallet;
            const wallet = newData?.wallet;
            const type = newData?.type;

            if (oldType === 'self') {
                if (!isValidReverseTransaction({
                    wallet: oldFromWallet,
                    newAmount: oldAmount,
                    type: 'from',
                    transType: oldWallet?.type,
                    reverse: true,
                    action: 'modify',
                    oldName: oldFromWalletInfo?.name,
                    oldType: oldFromWalletInfo?.type,
                    oldAmount: getOldAmount(oldFromWallet?._id, amount, wallet, fromWallet),
                })) return false;
                if (!isValidReverseTransaction({
                    wallet: oldWallet,
                    newAmount: oldAmount,
                    type: 'to',
                    transType: oldFromWallet?.type,
                    reverse: true,
                    action: 'modify',
                    oldName: oldWalletInfo?.name,
                    oldType: oldWalletInfo?.type,
                    oldAmount: getOldAmount(oldWallet?._id, amount, wallet, fromWallet),
                })) return false;
            } else {
                if (!isValidReverseTransaction({
                    wallet: oldWallet,
                    newAmount: oldAmount,
                    type: 'to',
                    transType: oldType,
                    reverse: true,
                    action: 'modify',
                    oldName: oldWalletInfo?.name,
                    oldType: oldWalletInfo?.type,
                    oldAmount: getOldAmount(oldWallet?._id, amount, wallet),
                })) return false;
            }

            if (type === 'self') {
                if (!isValidReverseTransaction({
                    wallet: fromWallet,
                    newAmount: amount,
                    type: 'from',
                    transType: wallet?.type,
                    action: 'modify',
                    oldAmount: getOldAmount(fromWallet?._id, oldAmount, oldWallet, oldFromWallet),
                })) return false;
                if (!isValidReverseTransaction({
                    wallet: wallet,
                    newAmount: amount,
                    type: 'to',
                    transType: fromWallet?.type,
                    action: 'modify',
                    oldAmount: getOldAmount(wallet?._id, oldAmount, oldWallet, oldFromWallet),
                })) return false;
            } else {
                if (!isValidReverseTransaction({
                    wallet: wallet,
                    newAmount: amount,
                    type: 'to',
                    transType: type,
                    action: 'modify',
                    oldAmount: getOldAmount(wallet?._id, oldAmount, oldWallet, oldFromWallet),
                })) return false;
            }

            setLoading(true);

            const res = await transactionUpdateAPI(authToken, data?._id, newData);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            showToast(apiResponseMessage);
            setAlertVisibility(false);
            setLoading(false);

            return isValidApiResponse;
        } catch (error) {
            setLoading(false);
            console.log(`modifyTransaction:`, error);
            return false
        }
    }

    const handleModalDissmiss = useCallback(() => {
        setAlertVisibility(false);
    }, [])

    return {
        loading,
        alertVisibility,
        alertData,

        isValidReverseTransaction,
        handleEditPress,
        removeTransaction,
        handleModalDissmiss,
        modifyTransaction,
    }
}