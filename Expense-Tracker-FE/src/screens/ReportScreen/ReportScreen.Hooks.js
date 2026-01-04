import { useCallback, useRef, useState } from "react";
import { screenWidth, useTopPadding } from "../../helpers/responsive";
import { getFromReducer, reducers } from "../../redux/helper";
import { TRANSACTION_TYPES } from "../../helpers/helper";
import { Animated } from "react-native";

const useScreenHooks = () => {

    // Variables
    const _pageRef = useRef();
    const scrollX = useRef(new Animated.Value(0)).current;
    const topSpace = useTopPadding();
    const expenses = getFromReducer(reducers.ExpensesGraphReducer);
    const incomes = getFromReducer(reducers.IncomesGraphReducer);


    // UseStates
    const [title, setTitle] = useState(TRANSACTION_TYPES[0].name);

    // UseEffects


    // Methods
    const handleTransactionTypeChange = useCallback((position) => {
        _pageRef?.current?.scrollTo({ x: position, animated: true, });
    }, [])

    const handleScollEnd = useCallback((scroll) => {
        try {
            const index = Math.round(scroll?.nativeEvent?.contentOffset?.x / screenWidth);
            if (index > -1 && index < 2) setTitle(TRANSACTION_TYPES[index]?.name);
        } catch (error) {
            console.log(error);
        }
    }, [])

    return {
        _pageRef,
        scrollX,
        topSpace,
        expenses,
        incomes,
        title,

        handleTransactionTypeChange,
        handleScollEnd,
    };
}

export default useScreenHooks