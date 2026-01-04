import Toast from 'react-native-simple-toast';
import { COLOR } from './colors';
import moment from 'moment';
import { ResponsiveSizeWp } from './responsive';
import { TRANSACTION_OPERATION } from './helper';
import { currencySymbol } from './strings';

export const showToast = (message) => {
    if (message && message?.trim() !== '' && message !== null) {
        Toast.show(message, Toast.SHORT, {
            backgroundColor: COLOR.BLACK,
            textColor: COLOR.WHITE,
        });
    }
}

export const calculateTotalBalance = (data, key = 'balance') => {
    if (data?.length === 0) return 0;
    if (data?.length === 1) return data[0][key]
    return data.reduce((pre, current) => typeof (pre) === 'number' ? pre + current[key] : pre[key] + current[key]);
}

export const validateAmount = (wallet, amount = 0, type = 'to', transType) => {
    const transactionOp = TRANSACTION_OPERATION[`${wallet?.type}-${type}-${transType}`];
    const balance = wallet?.balance ?? 0;
    if (transactionOp !== '+' && amount > balance) {
        showToast(`Amount can't be grater then ${type === 'to' ? 'wallet' : 'from wallet'} balance.`);
        return false;
    }
    return true;
}

export const parseBoldText = (inputText) => {
    if (!inputText) return [];

    const parts = [];
    const regex = /\*\*(.*?)\*\*/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(inputText)) !== null) {
        // Add text before the match
        if (match.index > lastIndex) {
            parts.push({
                text: inputText.substring(lastIndex, match.index),
                bold: false
            });
        }

        // Add the bold text (content between **)
        parts.push({
            text: match[1],
            bold: true
        });

        lastIndex = regex.lastIndex;
    }

    // Add remaining text after the last match
    if (lastIndex < inputText.length) {
        parts.push({
            text: inputText.substring(lastIndex),
            bold: false
        });
    }

    return parts;
};

export const formattedNumber = (value) => {
    const units = ["", "K", "M", "B", "T"];
    let unitIndex = 0;

    while (value >= 1000 && unitIndex < units.length - 1) {
        value /= 1000;
        unitIndex++;
    }

    const formatted = value % 1 === 0 ? value.toString() : value.toFixed(1);

    return `${formatted}${units[unitIndex]}`;
}

export const formateAmount = (value) => {
    const currency = currencySymbol;
    const result = isNaN(value) ? `Invalid Amount` : `${currency}${parseFloat(value || 0).toLocaleString()}`;
    return result;
}

export const getMonthRange = (monthString) => {
    const startDate = moment(monthString, 'YYYY-MM').startOf('month').format('YYYY-MM-DD');
    const endDate = moment(monthString, 'YYYY-MM').endOf('month').format('YYYY-MM-DD');
    return { startDate, endDate };
};

export const generateDateRange = (startDate, endDate) => {
    let range = {};
    let start = moment.utc(startDate);
    let end = moment.utc(endDate);

    if (start.isAfter(end)) {
        // Ensure start is before end, swap if necessary
        let temp = start;
        start = end;
        end = temp;
    }

    let current = moment.utc(start);

    while (current.isSameOrBefore(end)) {
        const dayKey = current.format('YYYY-MM-DD');

        if (current.isSame(start, 'day') && current.isSame(end, 'day')) {
            // Same start and end day
            range[dayKey] = {
                startingDay: true,
                endingDay: true,
                color: COLOR.GREY_3,
                textColor: COLOR.SECONDARY_LIGHT,
            };
        } else if (current.isSame(start, 'day')) {
            // Start day
            range[dayKey] = {
                startingDay: true,
                color: COLOR.GREY_3,
                textColor: COLOR.SECONDARY_LIGHT,
                borderRadius: ResponsiveSizeWp(20),
                width: ResponsiveSizeWp(40),
                height: ResponsiveSizeWp(40),
            };
        } else if (current.isSame(end, 'day')) {
            // End day
            range[dayKey] = {
                endingDay: true,
                color: COLOR.GREY_3,
                textColor: COLOR.SECONDARY_LIGHT,
            };
        } else {
            // Middle days
            range[dayKey] = {
                color: COLOR.GREY_3,
                textColor: COLOR.SECONDARY_LIGHT,
            };
        }

        current.add(1, 'day');
    }

    // Highlight only the start date if no end date is selected
    if (startDate && !endDate) {
        range[startDate] = {
            startingDay: true,
            endingDay: true,
            color: COLOR.GREY_3,
            textColor: COLOR.SECONDARY_LIGHT,
        };
    }

    return range;
};

export const dataSort = (list = [], field, sort = 'asc') => { // sort = asc / desc
    if (sort === 'desc') return list?.sort((a, b) => b[field]?.toLowerCase()?.localeCompare(a[field]?.toLowerCase()))
    return list?.sort((a, b) => a[field]?.toLowerCase()?.localeCompare(b[field]?.toLowerCase()))
}

export const formateUserDataForSplit = (user) => {
    return {
        _id: user?._id,
        name: user?.name,
        image: user?.image,
        amount: '0',
        parts: 1,
    };
}

export const normalizeText = (text) => text?.toLowerCase()?.trim();

export const compareString = (str1 = '', str2 = '') => normalizeText(str1)?.includes(normalizeText(str2));
