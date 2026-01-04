import {
    Image,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import React, { useCallback, useMemo } from 'react'
import useScreenHooks from './HomeScreen.Hooks';
import { styles } from './styles';
import Feather from 'react-native-vector-icons/Feather';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { COLOR } from '../../helpers/colors';
import FloatingAddButton from './components/FloatingAddButton';
import BalanceStack from './components/BalanceStack';
import TransactionList from '../../components/transaction/TransactionList';
import EmptyPlacholder from '../../components/EmptyPlacholder';

const HomeScreen = () => {

    const {
        topSpace,
        userData,
        data,
        loading,
        totalRequests,

        handleProfilePress,
        handleSearchPress,
        handleRequestsPress,
        handleAddTransactionPress,
        handleTransactionPagination,
    } = useScreenHooks();

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <View style={styles.headerContainer}>
                <View style={styles.infoContainer}>
                    <Text style={styles.helloText} numberOfLines={1}>Hello,</Text>
                    <Text style={styles.nameText} numberOfLines={1}>{userData?.name}</Text>
                </View>
                <TouchableOpacity style={styles.button} onPress={handleSearchPress}>
                    <Feather
                        name='search'
                        size={ResponsiveSizeWp(20)}
                        color={COLOR.WHITE}
                    />
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleProfilePress}>
                    {
                        userData?.image?.startsWith('http') ?
                            <Image
                                source={{ uri: userData?.image }}
                                resizeMode='cover'
                                style={styles.profileStyle}
                            />
                            :
                            <Text style={styles.nameText} numberOfLines={1}>{userData?.name?.charAt(0)}</Text>
                    }
                </TouchableOpacity>
            </View>
            <View style={styles.cardContainer}>
                <BalanceStack />
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText} numberOfLines={1}>Recent Transactions</Text>
                    {
                        typeof (totalRequests) === 'number' && totalRequests > 0 &&
                        <TouchableOpacity
                            style={styles.requestButton}
                            onPress={handleRequestsPress}
                        >
                            <Text style={styles.requestButtonText} numberOfLines={1}>
                                {`Request${totalRequests > 1 ? 's' : ''} (${totalRequests})`}
                            </Text>
                        </TouchableOpacity>
                    }
                </View>
            </View>

            <TransactionList
                data={data.data}
                animated
                loading={loading}
                showFooter={data?.pagination?.hasNextPage}
                onScroll={useCallback(async (e) => {
                    const yOffset = e.nativeEvent.contentOffset.y;
                    const height = e.nativeEvent.layoutMeasurement.height;
                    const contentHeight = e.nativeEvent.contentSize.height;

                    const isCloseToBottom = height + yOffset >= contentHeight - ResponsiveSizeWp(20);

                    if (isCloseToBottom && !loading) {
                        handleTransactionPagination()
                    }
                }, [loading, handleTransactionPagination])}
                contentContainerStyle={{ paddingBottom: data?.pagination?.hasNextPage ? ResponsiveSizeWp(55) : ResponsiveSizeWp(85) }}
                listEmptyPlaceholder={
                    !loading &&
                    <EmptyPlacholder
                        icon={{
                            icon: 'Feather',
                            name: 'clock',
                            size: ResponsiveSizeWp(30),
                        }}
                        message={`No recent transactions.\nYour latest activity will appear here.`}
                        actionText={`Add Transaction`}
                        action={handleAddTransactionPress}
                        style={{ paddingBottom: ResponsiveSizeWp(60) }}
                    />
                }
            />

            <FloatingAddButton onPress={handleAddTransactionPress} />
        </View>
    )
}

export default HomeScreen