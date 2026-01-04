export const parseApiResponse = (res) => {
    return {
        isValidApiResponse: res?.data?.status === true,
        apiResponseMessage: res?.data?.message ?? `Something went wrong`,
        apiResponseData: res?.data?.data,
        data: res?.data,
    }
}

export const headers = (authToken) => {
    return {
        headers: {
            'Authorization': `Bearer ${authToken}`,
        },
    }
}

/*
// Usage 
const { isValidApiResponse, apiResponseData, apiResponseMessage, } = parseApiResponse(res);
*/

/* 
try {
    const res = await api();
    const { isValidApiResponse, apiResponseData, apiResponseMessage, } = parseApiResponse(res);

    if (isValidApiResponse) {
        if (apiResponseData) {

        }
    } else {
        ErrorToast('', apiResponseMessage);
    }
} catch (error) {
    console.log('fetchStoreList Error: ', error.message);
}
*/

export const sockets = {
    Wallet: {
        Create: `wallet-create`,
        Update: `wallet-update`,
        Remove: `wallet-remove`,
    },
    TransactionChanges: `transaction-changes`,
    TransactionRequestChanges: `transaction-request-changes`,
    DueTransaction: {
        change: `due-transaction-change`,
        balance: `due-transaction-balance`,
        join: `join-transaction-room`,
        leave: `leave-transaction-room`,
    },
    ExpenseGraph: `expense-graph`,
    IncomeGraph: `income-graph`,
    BalanceChange: `balance-change`,
    UserDataChanges: `user-data-changes`,
    FriendListChanges: `friend-list-changes`,
}