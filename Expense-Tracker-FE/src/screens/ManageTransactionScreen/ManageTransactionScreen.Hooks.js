import { useTopPadding } from "../../helpers/responsive";
import { useCallback, useEffect, useState } from "react";
import { DATE_STORE_FORMAT, TRANSACTION_TYPES, TRANSACTION_MODES, SPLIT_DISTRIBUTION } from "../../helpers/helper";
import { getFromReducer, reducers } from "../../redux/helper";
import { checkEmptyFields } from "../../helpers/validator";
import { formateUserDataForSplit, showToast, validateAmount } from "../../helpers/helper-functions";
import moment from "moment";
import { useNavigation } from "@react-navigation/native";
import { transactionCreateAPI } from "../../api/utils";
import { parseApiResponse } from "../../api/helper";
import { useParams } from "../../navigation/helper";
import { useTransactionAPI } from "../../hooks/transaction/useTransactionAPI";

const useScreenHooks = () => {
    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const { oldData, isEditMode } = useParams();
    const authToken = getFromReducer(reducers.AuthReducer);
    const userData = getFromReducer(reducers.UserDataReducer);
    const friendsList = getFromReducer(reducers.FriendListReducer);
    const wallets = getFromReducer(reducers.WalletsReducer);
    const { alertData, alertVisibility, handleModalDissmiss, modifyTransaction, loading: process } = useTransactionAPI(oldData);

    // UseStates
    const [loading, setLoading] = useState(false);
    const [confirmationVisible, setConfirmationVisibility] = useState(false);
    const [splitWithData, setSplitWithData] = useState({
        title: 'Split with Friends',
        list: friendsList,
    })

    const [data, setData] = useState({
        mode: TRANSACTION_MODES[0].id,
        type: TRANSACTION_TYPES[0].id,
        wallet: '',
        date: moment(new Date()).format(DATE_STORE_FORMAT).toString(),
        amount: '0',
        desc: '',
        transactionId: '',
        expenseCategory: '',
        incomeCategory: '',
        splitWith: [],
        splitDistribution: '',
    })

    // UseEffects
    useEffect(() => {
        if (oldData && isEditMode) {
            setData({
                mode: oldData?.mode,
                type: oldData?.type,
                wallet: wallets?.find(w => w?._id === oldData?.wallet),
                fromWallet: wallets?.find(w => w?._id === oldData?.fromWallet),
                date: moment(new Date(oldData?.date)).format(DATE_STORE_FORMAT).toString(),
                amount: oldData?.amount?.toString(),
                desc: oldData?.desc,
                transactionId: oldData?.transactionId,
                expenseCategory: oldData?.expenseCategory?.id,
                incomeCategory: oldData?.incomeCategory?.id,
                splitDistribution: oldData?.splitDistribution,
                splitWith: oldData?.splitWith,
            })
        }
    }, [oldData, isEditMode, wallets])

    useEffect(() => { setLoading(process); }, [process])

    useEffect(() => {
        setSplitWithData({
            title: 'Split with Friends',
            list: friendsList,
        })
    }, [friendsList])

    useEffect(() => {
        handleChanges('wallet', wallets?.find(w => w?._id === oldData?.wallet));

        if (data?.type === TRANSACTION_TYPES[0].id) { handleChanges('expenseCategory', oldData?.expenseCategory?.id || ''); }
        else { handleChanges('expenseCategory', ''); }

        if (data?.type === TRANSACTION_TYPES[1].id) { handleChanges('incomeCategory', oldData?.incomeCategory?.id || ''); }
        else { handleChanges('incomeCategory', ''); }

        if (data?.type === TRANSACTION_TYPES[2].id) { handleChanges('fromWallet', wallets?.find(w => w?._id === oldData?.fromWallet) || ''); }
        else { handleChanges('fromWallet', ''); }
    }, [data?.type, isEditMode, oldData, wallets])

    useEffect(() => {
        handleChanges('wallet', wallets?.find(w => w?._id === oldData?.wallet) || '');
    }, [data?.fromWallet, isEditMode, oldData, wallets])

    useEffect(() => {
        handleChanges('type', oldData?.type || TRANSACTION_TYPES[0]?.id);
        if (data?.mode === TRANSACTION_MODES[1].id) {
            handleChanges('splitDistribution', oldData?.splitDistribution || SPLIT_DISTRIBUTION[0]?.id);
            handleChanges('splitWith', oldData?.splitWith || [{ ...formateUserDataForSplit(userData), amount: data?.amount }]);
        } else {
            handleChanges('splitDistribution', '');
            handleChanges('splitWith', []);
        }
    }, [data?.mode])

    // Methods
    const handleChanges = useCallback((key, value) => {
        setData(pre => ({ ...pre, [key]: value }));
    }, [])

    const handleSubmit = useCallback(async () => {
        if (checkEmptyFields(data, ['expenseCategory', 'incomeCategory', 'transactionId', 'fromWallet', 'splitWith', 'splitDistribution', 'mode'])) {
            showToast(`Please provide all the required details.`);
            return;
        }

        if (data?.type == TRANSACTION_TYPES[0].id && data?.expenseCategory === '') {
            showToast(`Please select expense category.`);
            return;
        }

        if (data?.type == TRANSACTION_TYPES[1].id && data?.incomeCategory === '') {
            showToast(`Please select income category.`);
            return;
        }

        const amount = parseFloat(data?.amount);
        const fromWallet = data?.fromWallet;
        const wallet = data?.wallet;

        if (amount <= 0) {
            showToast(`Amount must be grater then 0.`);
            return;
        }

        if (isEditMode) {
            setConfirmationVisibility(true);
            return;
        }

        if (data?.type === 'self') {
            if (!validateAmount(fromWallet, amount, 'from', wallet?.type)) return;
            if (!validateAmount(wallet, amount, 'to', fromWallet?.type)) return;
        } else {
            if (!validateAmount(wallet, amount, 'to', data?.type)) return;
        }

        if (data?.mode === TRANSACTION_MODES[1]?.id) {
            const totalAmount = data?.splitWith?.reduce((total, item) => total + (parseInt(item?.amount) || 0), 0) || 0;
            if (totalAmount > amount) {
                showToast(`Total split amount cannot be greater than the main amount.`);
                return;
            }
            if (data?.splitWith?.some(split => parseInt(split?.amount) <= 0 || split?.amount?.toString()?.trim() === '')) {
                showToast(`Split amount must be grater then 0.`);
                return;
            }
        }

        try {
            setLoading(true);

            const body = {};
            body['mode'] = data?.mode;
            body['type'] = data?.type;
            body['desc'] = data?.desc?.trim();
            if (data?.expenseCategory) body['expenseCategory'] = data?.expenseCategory;
            if (data?.incomeCategory) body['incomeCategory'] = data?.incomeCategory;
            body['date'] = data?.date;
            body['transactionId'] = data?.transactionId;
            body['amount'] = amount;
            body['wallet'] = wallet;

            if (fromWallet?._id && data?.type === TRANSACTION_TYPES[2].id) body['fromWallet'] = fromWallet;

            if (data?.mode === TRANSACTION_MODES[1]?.id && data?.splitWith?.length > 0) {
                body['splitDistribution'] = data?.splitDistribution;
                body['splitWith'] = data?.splitWith.map(split => ({ ...split, amount: parseInt(split?.amount || 0), }))
            }

            const res = await transactionCreateAPI(authToken, body);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            if (isValidApiResponse) {
                setLoading(false);
                showToast(`Transaction added successfully!`);
                if (navigation.canGoBack()) navigation.goBack();
            } else {
                showToast(apiResponseMessage);
            }
        } catch (error) {
            showToast(`Transaction Error: ${error?.message}`);
            console.log(`Transaction Error: ${error?.message}`);
        } finally {
            setLoading(false);
        }
    }, [data, authToken, validateAmount, oldData, isEditMode])

    const handleConfirmationPress = useCallback(async () => {
        setConfirmationVisibility(false);
        setTimeout(async () => {
            const amount = parseInt(data?.amount);

            if (data?.mode === TRANSACTION_MODES[1]?.id) {
                const totalAmount = data?.splitWith?.reduce((total, item) => total + (parseInt(item?.amount) || 0), 0) || 0;
                if (totalAmount > amount) {
                    showToast(`Total split amount cannot be greater than the main amount.`);
                    return;
                }
                if (data?.splitWith?.some(split => parseInt(split?.amount) <= 0 || split?.amount?.toString()?.trim() === '')) {
                    showToast(`Split amount must be grater then 0.`);
                    return;
                }
            }

            const transactionModified = await modifyTransaction(data);
            if (transactionModified === true && navigation.canGoBack()) navigation?.pop(2);
        }, 500);
    }, [data])

    const handleConfirmationDissmiss = useCallback(async () => {
        setConfirmationVisibility(false);
    }, [data])

    return {
        topSpace,
        data,
        wallets,
        loading,
        splitWithData,
        isEditMode,
        alertData,
        alertVisibility,
        confirmationVisible,

        handleSubmit,
        handleChanges,
        handleModalDissmiss,
        handleConfirmationDissmiss,
        handleConfirmationPress,
    };
}

export default useScreenHooks