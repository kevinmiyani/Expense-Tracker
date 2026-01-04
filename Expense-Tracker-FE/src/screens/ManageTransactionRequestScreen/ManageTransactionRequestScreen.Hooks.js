import { useCallback, useEffect, useMemo, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { useParams } from "../../navigation/helper";
import { useNavigation } from "@react-navigation/native";
import { getFromReducer, reducers } from "../../redux/helper";
import moment from "moment";
import { DATE_STORE_FORMAT, TRANSACTION_TYPES } from "../../helpers/helper";
import { checkEmptyFields } from "../../helpers/validator";
import { showToast, validateAmount } from "../../helpers/helper-functions";
import { parseApiResponse } from "../../api/helper";
import { getTransactionByIdAPI, transactionSettlementCreateAPI } from "../../api/utils";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const navigation = useNavigation();
    const authToken = getFromReducer(reducers.AuthReducer);
    const wallets = getFromReducer(reducers.WalletsReducer);
    const { data: oldData } = useParams();

    // UseStates
    const [data, setData] = useState(oldData);
    const [loading, setLoading] = useState(false);
    const [transactionData, setTransactionData] = useState();
    const mode = useMemo(() => data?.mode, [data?.mode]);
    const transactionId = useMemo(() => data?.transaction?._id, [data?.transaction?._id]);

    // UseEffects
    useEffect(() => {
        setData({
            ...oldData,
            requestDate: oldData?.date,
            requestExpenseCategory: oldData?.expenseCategory,
            requestIncomeCategory: oldData?.incomeCategory,

            expenseCategory: '',
            incomeCategory: '',

            date: moment(new Date()).format(DATE_STORE_FORMAT).toString(),
        });
    }, [oldData])

    useEffect(() => {
        if (mode === 'settlement-request') fetchTransactionData(transactionId);
    }, [mode, transactionId])

    // Methods
    const handleChanges = useCallback((key, value) => {
        setData(pre => ({ ...pre, [key]: value }));
    }, [])

    const handleAddPress = useCallback(async () => {
        try {
            const body = {};
            body['type'] = data?.type;
            body['expenseCategory'] = data?.expenseCategory;
            body['incomeCategory'] = data?.incomeCategory;
            body['desc'] = data?.desc;
            body['date'] = data?.date;
            body['transactionId'] = data?.transactionId;
            body['amount'] = data?.amount;
            body['wallet'] = data?.wallet;
            body['requestFor'] = data?._id;
            body['mode'] = data?.mode;
            body['requestFrom'] = data?.requestFrom;
            body['splitTransactionId'] = data?.transaction?._id;

            if (checkEmptyFields(body, ['expenseCategory', 'incomeCategory', 'transactionId'])) {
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

            const amount = parseFloat(body?.amount);
            const wallet = body?.wallet;

            if (amount <= 0) {
                showToast(`Amount must be grater then 0.`);
                return;
            }

            if (!validateAmount(wallet, amount, 'to', data?.type)) return;

            setLoading(true);

            body['amount'] = amount;
            body['wallet'] = wallet;

            const res = await transactionSettlementCreateAPI(authToken, body);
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
    }, [data, authToken, validateAmount, oldData])

    const fetchTransactionData = useCallback(async (id) => {
        try {
            const res = await getTransactionByIdAPI(authToken, id);
            const { isValidApiResponse, apiResponseData, } = parseApiResponse(res);
            if (isValidApiResponse && apiResponseData) setTransactionData(apiResponseData);
        } catch (error) {
            console.log('fetchTransactionData: ', error);
        }
    }, [authToken, transactionId])

    return {
        topSpace,
        data,
        transactionData,
        wallets,
        loading,
        mode,

        handleChanges,
        handleAddPress,
    };
}

export default useScreenHooks