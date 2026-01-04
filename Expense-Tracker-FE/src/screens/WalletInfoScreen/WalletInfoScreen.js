import {
    Text,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './WalletInfoScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import InfoCard from './components/InfoCard';
import TransactionList from '../../components/transaction/TransactionList';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import EmptyPlacholder from '../../components/EmptyPlacholder';
import BottomBannerAdWrapper from '../../components/ads/BottomBannerAdWrapper';

const WalletInfoScreen = () => {

    const {
        topSpace,
        walletInfo,
        loading,
        data,

        handleTransactionPagination,
    } = useScreenHooks();

    return (
        <BottomBannerAdWrapper>
            <View style={[styles.container, { paddingTop: topSpace }]}>
                <ScreenHeader title={'Wallet Information'} />

                <InfoCard data={walletInfo} />

                <Text style={styles.titleText}>{`Transactions`}</Text>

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
                            style={{ paddingTop: ResponsiveSizeWp(120) }}
                            message={`No transactions found in this wallet.\nStart tracking your transactions here.`}
                        />
                    }
                />
            </View>
        </BottomBannerAdWrapper>
    )
}

export default WalletInfoScreen