import { useCallback, useState, } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { getFromReducer, reducers } from "../../redux/helper";
import { useStatisticsTransactionPagination } from "../../utils/initialDataLoad";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const data = getFromReducer(reducers.StatisticsTransactionsReducer);
    const graphData = getFromReducer(reducers.StatisticsGraphReducer);
    const filter = getFromReducer(reducers.StatisticsFilterReducer)

    const { fetchTransactionsPage } = useStatisticsTransactionPagination();

    // UseStates
    const [loading, setLoading] = useState(false);


    // UseEffects


    // Methods 
    const handleTransactionPagination = useCallback(async () => {
        setLoading(true);
        await fetchTransactionsPage();
        setLoading(false);
    }, [fetchTransactionsPage, data])

    return {
        topSpace,
        data,
        graphData,
        loading,
        filter,

        handleTransactionPagination,
    };
}

export default useScreenHooks