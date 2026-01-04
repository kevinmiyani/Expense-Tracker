import { useCallback, useEffect, useState } from "react";
import { useTopPadding } from "../../helpers/responsive";
import { getFromReducer, reducers } from "../../redux/helper";
import { compareString, normalizeText } from "../../helpers/helper-functions";

const useScreenHooks = () => {

    // Variables
    const topSpace = useTopPadding();
    const allData = getFromReducer(reducers.FriendListReducer);

    // UseStates
    const [search, setSearch] = useState('');
    const [data, setData] = useState([]);

    // UseEffects
    useEffect(() => {
        handleSearch(search);
    }, [search, allData])

    // Methods
    const handleSearch = useCallback((keyword) => {
        if (keyword?.trim()) {
            setData(
                allData?.filter(user =>
                    compareString(user?.name, keyword) ||
                    compareString(user?.email, keyword) ||
                    normalizeText(user?.uniqueId) === normalizeText(keyword)
                )
            )
        } else {
            setData(allData);
        }
    }, [allData, search])

    return {
        topSpace,
        search,
        data,

        setSearch,
    };
}

export default useScreenHooks