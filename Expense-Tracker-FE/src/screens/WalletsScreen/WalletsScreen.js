import {
    FlatList,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import React, { useMemo } from 'react'
import { styles } from './styles';
import useScreenHooks from './WalletsScreen.Hooks';
import { COLOR } from '../../helpers/colors';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import Feather from 'react-native-vector-icons/Feather';
import EmptyPlacholder from '../../components/EmptyPlacholder';

const WalletsScreen = () => {

    const {
        topSpace,
        balance,
        data,

        renderItem,
        handleAddNewWallet,
    } = useScreenHooks();

    return (
        <View style={[styles.wrapper, { paddingTop: topSpace }]}>
            <View style={styles.balanceContainer}>
                <Text style={styles.balanceText}>{balance}</Text>
                <Text style={styles.balanceTitle}>Total Balance</Text>
            </View>
            <View style={styles.walletContainer}>
                <View style={styles.walletHeaderContainer}>
                    <Text style={styles.titleText}>My Wallets</Text>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleAddNewWallet}
                    >
                        <Feather
                            name={'plus'}
                            color={COLOR.PRIMARY}
                            size={ResponsiveSizeWp(20)}
                        />
                    </TouchableOpacity>
                </View>
                {
                    data?.length > 0 ?
                        <FlatList
                            data={data}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={renderItem}
                            style={styles.listStyle}
                            contentContainerStyle={styles.listContentContainerStyle}
                        />
                        :
                        <EmptyPlacholder
                            icon={{
                                icon: 'Ionicons',
                                name: 'wallet-outline',
                                size: ResponsiveSizeWp(30),
                            }}
                            message={`You don't have any wallets yet.\nStart by adding your first wallet.`}
                            actionText={`Add Wallet`}
                            action={handleAddNewWallet}
                            style={{ paddingBottom: ResponsiveSizeWp(20) }}
                        />
                }

            </View>
        </View>
    )
}

export default WalletsScreen