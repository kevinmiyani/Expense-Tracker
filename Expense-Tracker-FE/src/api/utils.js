import axios from "axios";
import { headers } from "./helper";

export const DOMAIN = `APP_BACKEND_DOMAIN_URL_HERE`;

export const BASE_URL = `${DOMAIN}/api`;
export const SHARE_BASE_URL = `${DOMAIN}/share`;

// BASE URLs
const USER_BASE_URL = `${BASE_URL}/user`
const FRIENDS_BASE_URL = `${USER_BASE_URL}/friends`
const WALLET_BASE_URL = `${BASE_URL}/wallet`
const TRANSACTION_BASE_URL = `${BASE_URL}/transaction`
const TRANSACTION_REQUEST_BASE_URL = `${BASE_URL}/transaction-request`
const BALANCE_BASE_URL = `${BASE_URL}/balance`
const APP_UPDATE_BASE_URL = `${BASE_URL}/app-update`

// Login URLs
const LOGIN_WITH_GOOGLE_URL = `${USER_BASE_URL}/login`

// Wallet URLs
const WALLET_CREATE_URL = `${WALLET_BASE_URL}/create`
const WALLET_LIST_BY_USER_URL = `${WALLET_BASE_URL}/user`

// Transaction URLs
const TRANSACTION_CREATE_URL = `${TRANSACTION_BASE_URL}/create`
const TRANSACTION_SETTLEMENT_CREATE_URL = `${TRANSACTION_BASE_URL}/create-settlement`
const TRANSACTION_LIST_BY_USER_URL = `${TRANSACTION_BASE_URL}/user`
const TRANSACTION_BY_MONTH_URL = `${TRANSACTION_BASE_URL}/calendar`
const TRANSACTION_LIST_BY_WALLET_URL = `${TRANSACTION_BASE_URL}/wallet`
const TRANSACTION_SEARCH_FOR_USER_URL = `${TRANSACTION_BASE_URL}/user-search`
const TRANSACTION_BETWEEN_DATES_URL = `${TRANSACTION_BASE_URL}/user-date-range`
const TRANSACTION_GRAPH_BETWEEN_DATES_URL = `${TRANSACTION_BASE_URL}/user-date-range-graph`
const INCOME_GRAPH_BETWEEN_DATES_URL = `${TRANSACTION_BASE_URL}/income-category-graph`
const EXPENSE_GRAPH_BETWEEN_DATES_URL = `${TRANSACTION_BASE_URL}/expense-category-graph`

// Transaction Request URLs
const TRANSACTION_REQUEST_LIST_BY_USER_URL = `${TRANSACTION_REQUEST_BASE_URL}/user`
const TRANSACTION_REQUEST_SEARCH_FOR_USER_URL = `${TRANSACTION_REQUEST_BASE_URL}/user-search`

// ----------------------- APIs -----------------------
// GET
export const getUserDataAPI = async (authToken) => {
    const res = await axios.get(USER_BASE_URL, headers(authToken));
    return res;
}

export const getFriendsListAPI = async (authToken) => {
    const res = await axios.get(FRIENDS_BASE_URL, headers(authToken));
    return res;
}

export const getFriendDataByIdAPI = async (authToken, id) => {
    const res = await axios.get(`${FRIENDS_BASE_URL}/${id}`, headers(authToken));
    return res;
}

export const getBalanceByUserAPI = async (authToken) => {
    const res = await axios.get(BALANCE_BASE_URL, headers(authToken));
    return res;
}

export const getDueBalanceByUserAPI = async (authToken, id) => {
    const res = await axios.get(`${BALANCE_BASE_URL}/${id}`, headers(authToken));
    return res;
}

export const getTransactionByIdAPI = async (authToken, id) => {
    const res = await axios.get(`${TRANSACTION_BASE_URL}/${id}`, headers(authToken));
    return res;
}

export const getTransactionListByUserAPI = async (authToken, page) => {
    const res = await axios.get(`${TRANSACTION_LIST_BY_USER_URL}?page=${page}&limit=15`, headers(authToken));
    return res;
}

export const getTransactionListForFriendByUserAPI = async (authToken, id, page) => {
    const res = await axios.get(`${TRANSACTION_LIST_BY_USER_URL}/${id}?page=${page}&limit=15`, headers(authToken));
    return res;
}

export const getTransactionRequestListByUserAPI = async (authToken, page) => {
    const res = await axios.get(`${TRANSACTION_REQUEST_LIST_BY_USER_URL}?page=${page}&limit=15`, headers(authToken));
    return res;
}

export const getTransactionRequestListForFriendByUserAPI = async (authToken, id, page) => {
    const res = await axios.get(`${TRANSACTION_REQUEST_LIST_BY_USER_URL}/${id}?page=${page}&limit=15`, headers(authToken));
    return res;
}

export const getTransactionListByWalletAPI = async (authToken, id, page) => {
    const res = await axios.get(`${TRANSACTION_LIST_BY_WALLET_URL}/${id}?page=${page}&limit=15`, headers(authToken));
    return res;
}

export const getWalletListByUserAPI = async (authToken) => {
    const res = await axios.get(WALLET_LIST_BY_USER_URL, headers(authToken));
    return res;
}

// POST
export const googleLoginAPI = async (data) => {
    const res = await axios.post(LOGIN_WITH_GOOGLE_URL, data);
    return res;
};

export const appForceUpdateAPI = async (data) => {
    const res = await axios.post(APP_UPDATE_BASE_URL, data);
    return res;
};

export const transactionCreateAPI = async (authToken, data) => {
    const res = await axios.post(TRANSACTION_CREATE_URL, data, headers(authToken));
    return res;
};

export const transactionSettlementCreateAPI = async (authToken, data) => {
    const res = await axios.post(TRANSACTION_SETTLEMENT_CREATE_URL, data, headers(authToken));
    return res;
};

export const transactionSearchByUserAPI = async (authToken, page, data) => {
    const res = await axios.post(`${TRANSACTION_SEARCH_FOR_USER_URL}?page=${page}&limit=15`, data, headers(authToken));
    return res;
};

export const transactionRequestSearchByUserAPI = async (authToken, page, data) => {
    const res = await axios.post(`${TRANSACTION_REQUEST_SEARCH_FOR_USER_URL}?page=${page}&limit=15`, data, headers(authToken));
    return res;
};

export const getTransactionsBetweenDatesByUserAPI = async (authToken, page, data) => {
    const res = await axios.post(`${TRANSACTION_BETWEEN_DATES_URL}?page=${page}&limit=15`, data, headers(authToken));
    return res;
};

export const getTransactionGraphBetweenDatesByUserAPI = async (authToken, data) => {
    const res = await axios.post(TRANSACTION_GRAPH_BETWEEN_DATES_URL, data, headers(authToken));
    return res;
};

export const getExpenseGraphBetweenDatesByUserAPI = async (authToken, data) => {
    const res = await axios.post(EXPENSE_GRAPH_BETWEEN_DATES_URL, data, headers(authToken));
    return res;
};

export const getIncomeGraphBetweenDatesByUserAPI = async (authToken, data) => {
    const res = await axios.post(INCOME_GRAPH_BETWEEN_DATES_URL, data, headers(authToken));
    return res;
};

export const getTransactionsByMonthAPI = async (authToken, data) => {
    const res = await axios.post(TRANSACTION_BY_MONTH_URL, data, headers(authToken));
    return res;
};

export const walletCreateAPI = async (authToken, data) => {
    const res = await axios.post(WALLET_CREATE_URL, data, headers(authToken));
    return res;
};

// PATCH
export const friendListManageAPI = async (authToken, data) => {
    const res = await axios.patch(FRIENDS_BASE_URL, data, headers(authToken));
    return res;
};

export const transactionUpdateAPI = async (authToken, id, data) => {
    const res = await axios.patch(`${TRANSACTION_BASE_URL}/${id}`, data, headers(authToken));
    return res;
};

export const walletUpdateAPI = async (authToken, id, data) => {
    const res = await axios.patch(`${WALLET_BASE_URL}/${id}`, data, headers(authToken));
    return res;
};

// DELETE
export const accountDeleteAPI = async (authToken) => {
    const res = await axios.delete(USER_BASE_URL, headers(authToken));
    return res;
};

export const transactionRemoveAPI = async (authToken, id) => {
    const res = await axios.delete(`${TRANSACTION_BASE_URL}/${id}`, headers(authToken));
    return res;
};

export const walletRemoveAPI = async (authToken, id) => {
    const res = await axios.delete(`${WALLET_BASE_URL}/${id}`, headers(authToken));
    return res;
};