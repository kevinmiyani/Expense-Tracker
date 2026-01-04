import { useNavigation, useRoute } from "@react-navigation/native";
import { useTopPadding } from "../../helpers/responsive";
import { useCallback, useEffect, useState } from "react";
import { WALLETS_TYPES } from "../../helpers/helper";
import { checkEmptyFields } from "../../helpers/validator";
import { showToast } from "../../helpers/helper-functions";
import { getFromReducer, reducers } from "../../redux/helper";
import { useCloudinaryUpload } from "../../hooks/cloudinary/useCloudinaryUpload";
import { walletCreateAPI, walletRemoveAPI, walletUpdateAPI } from "../../api/utils";
import { parseApiResponse } from "../../api/helper";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const params = useRoute().params;
    const navigation = useNavigation();
    const authToken = getFromReducer(reducers.AuthReducer);
    const { uploadImage } = useCloudinaryUpload();

    const oldWalletData = params?.data;

    // UseStates
    const [data, setData] = useState({
        name: params?.data?.name ?? '',
        icon: params?.data?.icon ?? '',
        type: params?.data?.type ?? WALLETS_TYPES[0].id,
        balance: params?.data?.balance?.toString() ?? '0',
    })
    const [loading, setLoading] = useState(false);
    const [updateConfirmationVisible, setUpdateConfirmationVisible] = useState(false);
    const [removeConfirmationVisible, setRemoveConfirmationVisible] = useState(false);


    // UseEffects
    useEffect(() => {
        handleChanges('balance', params?.data?.balance?.toString() ?? '0');
    }, [data?.type])

    // Methods
    const handleChanges = useCallback((key, value) => {
        setData(pre => ({ ...pre, [key]: value }));
    }, [data])

    const handleAddWallet = useCallback(async () => {
        if (checkEmptyFields(data, ['icon', 'iconAssets'])) {
            showToast(`Please provide all the required details.`);
            return;
        }
        try {
            setLoading(true);

            let image = data?.icon;
            if (!data?.icon?.startsWith('http') && data?.iconAssets != null && data?.iconAssets?.path) { image = await uploadImage(data?.iconAssets); }

            const body = {};
            body['type'] = data?.type;
            body['name'] = data?.name?.trim();
            body['icon'] = image;
            body['balance'] = parseFloat(data?.balance) ?? 0;

            const res = await walletCreateAPI(authToken, body);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            if (isValidApiResponse) {
                setLoading(false);
                showToast(`Wallet added successfully!`);
                if (navigation.canGoBack()) navigation.goBack();
            } else {
                showToast(apiResponseMessage);
            }
        } catch (error) {
            showToast(`Add Wallet Error: ${error?.message}`);
            console.log(`Add Wallet Error: ${error?.message}`);
        } finally {
            setLoading(false);
        }
    }, [data, authToken])

    const handleUpdateWallet = useCallback(async () => {
        if (checkEmptyFields(data, ['icon', 'iconAssets'])) {
            showToast(`Please provide all the required details.`);
            return;
        }
        setUpdateConfirmationVisible(true);
    }, [data, authToken, oldWalletData?._id])

    const onUpdateWallet = useCallback(async () => {
        try {
            setLoading(true);
            let image = data?.icon;
            if (!data?.icon?.startsWith('http') && data?.iconAssets != null && data?.iconAssets?.path) { image = await uploadImage(data?.iconAssets); }

            const body = {};
            body['type'] = data?.type;
            body['name'] = data?.name?.trim();
            body['icon'] = image;
            body['balance'] = parseFloat(data?.balance) ?? 0;

            const res = await walletUpdateAPI(authToken, oldWalletData?._id, body);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            if (isValidApiResponse) {
                setLoading(false);
                showToast(`Wallet updated successfully!`);
                if (navigation.canGoBack()) navigation.pop(2);
            } else {
                showToast(apiResponseMessage);
            }
        } catch (error) {
            showToast(`Update Wallet Error: ${error?.message}`);
            console.log(`Update Wallet Error: ${error?.message}`);
        } finally {
            setLoading(false);
        }
    }, [data, authToken, oldWalletData?._id])

    const handleRemoveWallet = useCallback(async () => { setRemoveConfirmationVisible(true); }, [oldWalletData?.id, authToken, onRemoveWallet])

    const onRemoveWallet = useCallback(async () => {
        if (!oldWalletData?._id) {
            showToast("Wallet ID is missing.");
            return;
        }
        if (oldWalletData?.balance !== 0) {
            showToast("Balance of wallet must be 0 to remove it.");
            return;
        }
        try {
            setLoading(true);

            const res = await walletRemoveAPI(authToken, oldWalletData?._id);
            const { isValidApiResponse, apiResponseMessage } = parseApiResponse(res);

            if (isValidApiResponse) {
                setLoading(false);
                showToast(`Wallet removed successfully!`);
                if (navigation.canGoBack()) navigation.pop(2);
            } else {
                showToast(apiResponseMessage);
            }
        } catch (error) {
            showToast(`Remove Wallet Error: ${error?.message}`);
            console.log(`Remove Wallet Error: ${error?.message}`);
        } finally {
            setLoading(false);
        }
    }, [oldWalletData?.id, authToken])

    const handleRemoveDismiss = useCallback(() => { setRemoveConfirmationVisible(false) }, [])
    const handleUpdateDismiss = useCallback(() => { setUpdateConfirmationVisible(false) }, [])

    const handleRemovePress = useCallback(() => {
        handleRemoveDismiss();
        setTimeout(onRemoveWallet, 500);
    }, [data])

    const handleUpdatePress = useCallback(() => {
        handleUpdateDismiss();
        setTimeout(onUpdateWallet, 500);
    }, [data, authToken, oldWalletData?._id])

    return {
        topSpace,
        oldWalletData,
        data,
        WALLETS_TYPES,
        loading,
        removeConfirmationVisible,
        updateConfirmationVisible,

        handleAddWallet,
        handleUpdateWallet,
        handleRemoveWallet,
        handleChanges,
        handleRemoveDismiss,
        handleUpdateDismiss,
        handleRemovePress,
        handleUpdatePress,
    };
}

export default useScreenHooks