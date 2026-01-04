import {
    Text,
    View,
} from 'react-native'
import React, { useMemo } from 'react'
import useScreenHooks from './StatisticsScreen.Hooks';
import { styles } from './styles';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import ScreenHeader from '../../components/ScreenHeader';
import Filter from './components/Filter';
import BalanceContainer from './components/BalanceContainer';
import MultibarChart from './components/MultibarChart';
import { DATE_DISPLAY_FORMAT, STATISTICS_FILTERS_DATE_RANGE } from '../../helpers/helper';
import moment from 'moment';
import TransactionList from '../../components/transaction/TransactionList';
import EmptyPlacholder from '../../components/EmptyPlacholder';

const StatisticsScreen = () => {

    const {
        topSpace,
        data,
        graphData,
        loading,
        filter,

        handleTransactionPagination,
    } = useScreenHooks();

    const emptyMessage = useMemo(() => filter?.startDate === filter?.endDate ?
        `No transactions on ${moment(new Date(filter?.startDate)).format(DATE_DISPLAY_FORMAT)}`
        :
        `No transactions found between\n${moment(new Date(filter?.startDate)).format(DATE_DISPLAY_FORMAT)} - ${moment(new Date(filter?.endDate)).format(DATE_DISPLAY_FORMAT)}`,
        [filter?.startDate, filter?.endDate])

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <ScreenHeader title={'Statistics'} backVisible={false} />

            <View style={styles.graphContainer}>
                <Filter />
                {
                    filter?.id === STATISTICS_FILTERS_DATE_RANGE.id && filter?.startDate && filter?.endDate &&
                    <Text style={styles.dateText}>
                        {
                            filter?.startDate === filter?.endDate ?
                                moment(new Date(filter?.startDate)).format(DATE_DISPLAY_FORMAT)
                                :
                                `${moment(new Date(filter?.startDate)).format(DATE_DISPLAY_FORMAT)} - ${moment(new Date(filter?.endDate)).format(DATE_DISPLAY_FORMAT)}`
                        }
                    </Text>
                }
                <MultibarChart
                    data={graphData?.data}
                    lineIndicatiors={graphData?.indicators}
                    numberOfLines={2}
                    xAxisField={graphData?.axis?.x}
                    yAxisFields={graphData?.axis?.y}
                    xAxisStrokeVisible={true}
                />

                <BalanceContainer />

                <Text style={styles.titleText}>Transactions</Text>
            </View>

            <TransactionList
                data={data?.data}
                animated
                loading={loading}
                showFooter={data?.pagination?.hasNextPage}
                onScroll={(e) => {
                    const yOffset = e.nativeEvent.contentOffset.y;
                    const height = e.nativeEvent.layoutMeasurement.height;
                    const contentHeight = e.nativeEvent.contentSize.height;

                    const isCloseToBottom = height + yOffset >= contentHeight - ResponsiveSizeWp(20);

                    if (isCloseToBottom && !loading) handleTransactionPagination()
                }}
                contentContainerStyle={styles.listContentContainerStyle}
                listEmptyPlaceholder={
                    <EmptyPlacholder
                        icon={{
                            icon: 'FontAwesome6',
                            name: 'money-bill-transfer',
                            size: ResponsiveSizeWp(23),
                        }}
                        message={emptyMessage}
                        style={{ paddingBottom: ResponsiveSizeWp(15), }}
                    />
                }
            />
        </View>
    )
}

export default StatisticsScreen