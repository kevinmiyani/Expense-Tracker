import moment from "moment";
import { COLOR } from "./colors";
import { ResponsiveSizeWp } from "./responsive";

export const DATE_DISPLAY_FORMAT = 'DD MMMM, YYYY';
export const CREATED_AT_DISPLAY_FORMAT = 'hh:mm:ss A - DD MMMM, YYYY';
export const DATE_STORE_FORMAT = 'YYYY-MM-DD';
export const MONTH_STORE_FORMAT = 'YYYY-MM';
export const MONTH_DISPLAY_FORMAT = 'MMMM, YYYY';

export const TRANSACTION_MODES = [
    { id: 'personal', name: 'Personal' },
    { id: 'split', name: 'Split' },
]

export const TRANSACTION_TYPES = [
    { id: 'expense', name: 'Expense' },
    { id: 'income', name: 'Income' },
    { id: 'self', name: 'Self Transfer' }
]

export const WALLETS_TYPES = [
    { id: 'funds', name: 'Funds', bgColor: COLOR.GREEN, bgColor50: COLOR.GREEN_50, color: COLOR.WHITE, message: `Available funds` },
    { id: 'receivables', name: 'Receivables', bgColor: COLOR.GREEN, bgColor50: COLOR.GREEN_50, color: COLOR.WHITE, message: `Money owed to you` },
    { id: 'payables', name: 'Payables', bgColor: COLOR.RED, bgColor50: COLOR.RED_50, color: COLOR.WHITE, message: `Money you owe` },
]

export const SPLIT_DISTRIBUTION = [
    { id: 'equally', name: 'Equally' },
    { id: 'as-parts', name: 'As Parts' },
    { id: 'as-amounts', name: 'As Amounts' },
]

export const EXPENSE_CATEGORIES = [
    ...[
        // Basic Living
        { id: 'groceries', name: 'Groceries', color: '#4CAF50', icon: { name: 'cart-shopping', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(12) } },
        { id: 'rent', name: 'Rent / Mortgage', color: '#FF9800', icon: { name: 'house', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'utilities', name: 'Utilities', color: '#00BCD4', icon: { name: 'zap', type: 'Octicons', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'transportation', name: 'Transportation', color: '#3F51B5', icon: { name: 'car-alt', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'fuel', name: 'Fuel / Gas', color: '#FBC02D', icon: { name: 'gas-pump', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },
        { id: 'maintenance', name: 'Home Maintenance', color: '#8D6E63', icon: { name: 'tools', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },

        // Lifestyle
        { id: 'entertainment', name: 'Entertainment', color: '#014421', icon: { name: 'film', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'food-drink', name: 'Food & Drink', color: '#FF8A65', icon: { name: 'fast-food-outline', type: 'Ionicons', color: '#FFFFFF', size: ResponsiveSizeWp(16) } },
        { id: 'dining', name: 'Dining', color: '#FF7043', icon: { name: 'utensils', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'shopping', name: 'Shopping', color: '#EC407A', icon: { name: 'bag-shopping', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'clothing', name: 'Clothing', color: '#5C6BC0', icon: { name: 'shirt', type: 'Ionicons', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'personal', name: 'Personal', color: '#607D8B', icon: { name: 'user-alt', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },
        { id: 'subscriptions', name: 'Subscriptions / Streaming', color: '#009688', icon: { name: 'tv', type: 'Feather', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'travel', name: 'Travel / Vacation', color: '#9CCC65', icon: { name: 'plane', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },

        // Financial
        { id: 'insurance', name: 'Insurance', color: '#9C27B0', icon: { name: 'shield-halved', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'loan', name: 'Loan Payments', color: '#D32F2F', icon: { name: 'hand-holding-dollar', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'taxes', name: 'Taxes', color: '#7B1FA2', icon: { name: 'receipt', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'savings', name: 'Savings', color: '#388E3C', icon: { name: 'piggy-bank', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'investments', name: 'Investments', color: '#0288D1', icon: { name: 'chart-line', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },
        { id: 'bank-charges', name: 'Bank Charges', color: '#F57C00', icon: { name: 'university', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },

        // Health & Fitness
        { id: 'health', name: 'Health', color: 'rgba(228,32,83,1)', icon: { name: 'heartbeat', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'pharmacy', name: 'Pharmacy / Medicine', color: '#F06292', icon: { name: 'pills', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'fitness', name: 'Fitness / Gym', color: '#43A047', icon: { name: 'dumbbell', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(12) } },

        // Family & Education
        { id: 'education', name: 'Education / Tuition', color: '#2196F3', icon: { name: 'book', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(16) } },
        { id: 'childcare', name: 'Childcare', color: '#FFCA28', icon: { name: 'baby-carriage', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'gifts', name: 'Gifts / Donations', color: '#AB47BC', icon: { name: 'gift', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'pets', name: 'Pets', color: '#8E24AA', icon: { name: 'paw', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },

        // Work & Business
        { id: 'office', name: 'Office Supplies', color: '#455A64', icon: { name: 'briefcase', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'business', name: 'Business Expenses', color: '#607D8B', icon: { name: 'business', type: 'Ionicons', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'training', name: 'Professional Training', color: '#7CB342', icon: { name: 'graduation-cap', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'freelance', name: 'Freelance Expenses', color: '#FDD835', icon: { name: 'laptop-code', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'stationery', name: 'Stationery', color: '#D81B60', icon: { name: 'pencil-alt', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },

        // Transportation (Detailed)
        { id: 'public-transport', name: 'Public Transport', color: '#0288D1', icon: { name: 'bus', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'parking', name: 'Parking / Tolls', color: '#795548', icon: { name: 'square-parking', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'vehicle-maintenance', name: 'Vehicle Maintenance', color: '#F4511E', icon: { name: 'wrench', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },

        // Miscellaneous
        { id: 'electronics', name: 'Electronics', color: '#3949AB', icon: { name: 'laptop-mac', type: 'MaterialIcons', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'internet', name: 'Internet / Phone', color: '#00ACC1', icon: { name: 'wifi', type: 'Feather', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'laundry', name: 'Laundry / Cleaning', color: '#9E9D24', icon: { name: 'tshirt', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(12) } },
    ].sort((a, b) => a?.name?.localeCompare(b?.name)),
    { id: 'other', name: 'Other Expense', color: '#9E9E9E', icon: { name: 'more-horizontal', type: 'Feather', color: '#FFFFFF', size: ResponsiveSizeWp(18) } },
];

export const INCOME_CATEGORIES = [
    ...[
        { id: 'salary', name: 'Salary', color: '#00897B', icon: { name: 'briefcase', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'business-income', name: 'Business Income', color: '#6D4C41', icon: { name: 'business', type: 'Ionicons', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'freelance-income', name: 'Freelance / Side Hustle', color: '#546E7A', icon: { name: 'laptop-code', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'investment-returns', name: 'Investment Returns', color: '#0277BD', icon: { name: 'trending-up', type: 'Feather', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'rental-income', name: 'Rental Income', color: '#5E35B1', icon: { name: 'home', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(20) } },
        { id: 'dividends', name: 'Dividends', color: '#3949AB', icon: { name: 'chart-bar', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'interest-income', name: 'Interest Income', color: '#8E24AA', icon: { name: 'percent', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },
        { id: 'gift-income', name: 'Gifts Received', color: '#D81B60', icon: { name: 'gift', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'bonus', name: 'Bonus', color: '#7E57C2', icon: { name: 'star-fill', type: 'Octicons', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'tax-refund', name: 'Tax Refund', color: '#455A64', icon: { name: 'receipt', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'pension', name: 'Pension', color: '#5C6BC0', icon: { name: 'account-balance', type: 'MaterialIcons', color: '#FFFFFF', size: ResponsiveSizeWp(17) } },
        { id: 'pocket-money', name: 'Pocket Money', color: '#4CAF50', icon: { name: 'wallet', type: 'Ionicons', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'cashback', name: 'Cashback / Rewards', color: '#26A69A', icon: { name: 'coins', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(13) } },
        { id: 'refund', name: 'Refunds', color: '#0097A7', icon: { name: 'arrow-rotate-left', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'lottery', name: 'Lottery / Prize', color: '#FB8C00', icon: { name: 'gift-open', type: 'MaterialCommunityIcons', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'scholarship', name: 'Scholarship', color: '#8E24AA', icon: { name: 'graduation-cap', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'royalties', name: 'Royalties', color: '#3949AB', icon: { name: 'crown', type: 'FontAwesome6', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
        { id: 'assets-selling', name: 'Assets Selling', color: '#43A047', icon: { name: 'sell', type: 'MaterialIcons', color: '#FFFFFF', size: ResponsiveSizeWp(15) } },
        { id: 'crypto-income', name: 'Crypto Income', color: '#673AB7', icon: { name: 'bitcoin', type: 'FontAwesome', color: '#FFFFFF', size: ResponsiveSizeWp(16) } },
        { id: 'savings', name: 'Savings', color: '#009E73', icon: { name: 'piggy-bank', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } },
    ].sort((a, b) => a?.name?.localeCompare(b?.name)),
    { id: 'other-income', name: 'Other Income', color: '#1DA84F', icon: { name: 'rupee-sign', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(12) } },
];

export const SPLIT = { id: 'split', name: 'Split', color: COLOR.SPLITLABEL, icon: { name: 'users', type: 'FontAwesome5', color: '#FFFFFF', size: ResponsiveSizeWp(14) } };

export const TRANSACTION_OPERATION = {
    // Expense
    [`${WALLETS_TYPES[0].id}-to-${TRANSACTION_TYPES[0].id}`]: '-', // Expense From Funds
    [`${WALLETS_TYPES[1].id}-to-${TRANSACTION_TYPES[0].id}`]: '-', // Expense From Receivables
    [`${WALLETS_TYPES[2].id}-to-${TRANSACTION_TYPES[0].id}`]: '+', // Expense From Payables

    // Income
    [`${WALLETS_TYPES[0].id}-to-${TRANSACTION_TYPES[1].id}`]: '+', // Income In Funds
    [`${WALLETS_TYPES[1].id}-to-${TRANSACTION_TYPES[1].id}`]: '+', // Income In Receivables
    [`${WALLETS_TYPES[2].id}-to-${TRANSACTION_TYPES[1].id}`]: '-', // Income In Payables

    // Self (To)
    [`${WALLETS_TYPES[0].id}-to-${WALLETS_TYPES[0].id}`]: '+', // Funds to Funds
    [`${WALLETS_TYPES[0].id}-to-${WALLETS_TYPES[1].id}`]: '+', // Funds to Receivables
    [`${WALLETS_TYPES[0].id}-to-${WALLETS_TYPES[2].id}`]: '+', // Funds to Payables

    [`${WALLETS_TYPES[1].id}-to-${WALLETS_TYPES[0].id}`]: '+', // Receivables to Funds
    [`${WALLETS_TYPES[1].id}-to-${WALLETS_TYPES[1].id}`]: '+', // Receivables to Receivables
    [`${WALLETS_TYPES[1].id}-to-${WALLETS_TYPES[2].id}`]: '+', // Receivables to Payables

    [`${WALLETS_TYPES[2].id}-to-${WALLETS_TYPES[0].id}`]: '-', // Payables to Funds
    [`${WALLETS_TYPES[2].id}-to-${WALLETS_TYPES[1].id}`]: '-', // Payables to Receivables
    [`${WALLETS_TYPES[2].id}-to-${WALLETS_TYPES[2].id}`]: '+', // Payables to Payables

    // Self (From)
    [`${WALLETS_TYPES[0].id}-from-${WALLETS_TYPES[0].id}`]: '-', // Funds to Funds
    [`${WALLETS_TYPES[0].id}-from-${WALLETS_TYPES[1].id}`]: '-', // Funds to Receivables
    [`${WALLETS_TYPES[0].id}-from-${WALLETS_TYPES[2].id}`]: '-', // Funds to Payables

    [`${WALLETS_TYPES[1].id}-from-${WALLETS_TYPES[0].id}`]: '-', // Receivables to Funds
    [`${WALLETS_TYPES[1].id}-from-${WALLETS_TYPES[1].id}`]: '-', // Receivables to Receivables
    [`${WALLETS_TYPES[1].id}-from-${WALLETS_TYPES[2].id}`]: '-', // Receivables to Payables

    [`${WALLETS_TYPES[2].id}-from-${WALLETS_TYPES[0].id}`]: '+', // Payables to Funds
    [`${WALLETS_TYPES[2].id}-from-${WALLETS_TYPES[1].id}`]: '+', // Payables to Receivables
    [`${WALLETS_TYPES[2].id}-from-${WALLETS_TYPES[2].id}`]: '-', // Payables to Payables
}

export const STATISTICS_FILTERS = [
    {
        id: `weekly`,
        title: `Weekly`,
        startDate: moment(new Date()).subtract(6, 'days').format(DATE_STORE_FORMAT),
        endDate: moment(new Date()).format(DATE_STORE_FORMAT),
    },
    {
        id: `monthly`,
        title: `Monthly`,
        startDate: moment(new Date()).subtract(27, 'days').format(DATE_STORE_FORMAT),
        endDate: moment(new Date()).format(DATE_STORE_FORMAT),
    },
    {
        id: `yearly`,
        title: `Yearly`,
        startDate: moment(new Date()).subtract(11, 'months').format(DATE_STORE_FORMAT),
        endDate: moment(new Date()).format(DATE_STORE_FORMAT),
    },
]

export const STATISTICS_FILTERS_DATE_RANGE = {
    id: `date-range`,
    title: `Date Range`,
    startDate: moment(new Date()).subtract(6, 'days').format(DATE_STORE_FORMAT),
    endDate: moment(new Date()).format(DATE_STORE_FORMAT),
}

export const USER_INFO_TRANSACTION_TABS = [
    { id: 'transactions', name: 'Transactions', },
    { id: 'transaction-requests', name: 'Requests', },
]