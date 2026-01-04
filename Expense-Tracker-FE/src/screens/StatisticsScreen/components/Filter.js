import { StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import { STATISTICS_FILTERS } from '../../../helpers/helper'
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import FilterButton from './FilterButton';
import CalenderFilterButton from './CalenderFilterButton';

const Filter = () => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                {
                    STATISTICS_FILTERS.map((filter, index) =>
                        <React.Fragment key={index}>
                            {index > 0 && <View style={styles.line} />}
                            <FilterButton data={filter} />
                        </React.Fragment>
                    )
                }
            </View>
            <CalenderFilterButton />
        </View>
    )
}

export default memo(Filter)

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
        flexDirection: 'row',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: ResponsiveSizeWp(15),
        backgroundColor: COLOR.LIGHTGREY,
        borderWidth: ResponsiveSizeWp(1),
        borderColor: COLOR.WHITE_20,
        zIndex: 100,
    },
    line: {
        width: ResponsiveSizeWp(1),
        height: '40%',
        backgroundColor: COLOR.WHITE_20,
        borderRadius: ResponsiveSizeWp(10),
    },
})