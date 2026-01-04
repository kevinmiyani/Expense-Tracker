import { NativeModules } from "react-native";
import { iOS_Device } from "../../helpers/responsive";
import { showToast } from "../../helpers/helper-functions";
const { ClipboardModule } = NativeModules;

export const useClipboard = () => {
    const copyText = async (text) => {
        const res = await ClipboardModule.copyToClipboard(text);
        if (iOS_Device) showToast(res);
    };

    const pasteText = () => ClipboardModule.getFromClipboard();

    return {
        copyText,
        pasteText,
    }
}