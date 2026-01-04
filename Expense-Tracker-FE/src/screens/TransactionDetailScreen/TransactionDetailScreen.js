import {
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './TransactionDetailScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { CategoryIcon } from '../../assets/assets';
import { COLOR } from '../../helpers/colors';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import WalletCard from './components/WalletCard';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import ShareButton from '../../components/buttons/ShareButton';
import ViewShot from 'react-native-view-shot';
import LoadingModal from '../../components/modal/LoadingModal';
import WarningModal from '../../components/modal/WarningModal';
import ConfirmationModal from '../../components/modal/ConfirmationModal';
import TrancationDetailBannerAd from '../../components/ads/TrancationDetailBannerAd';
import SplitWith from './components/SplitWith';
import { TRANSACTION_MODES } from '../../helpers/helper';

const TransactionDetailScreen = () => {

    const {
        _container,
        topSpace,
        data,
        colors,
        loading,
        alertData,
        alertVisibility,
        confirmationVisible,
        actionNotAllowed,

        handleModalDissmiss,
        handleSharePress,
        handleCopyPress,
        handleDeletePress,
        handleEditPress,
        handleConfirmationPress,
        handleConfirmationDissmiss,
    } = useScreenHooks();

    return (
        <View style={[styles.container, { paddingTop: topSpace }]}>
            <ScreenHeader
                title={'Transaction'}
            >
                <ShareButton onPress={handleSharePress} />
            </ScreenHeader>

            <ScrollView
                style={[styles.container, { marginTop: ResponsiveSizeWp(20) }]}
                bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={data?.allActionDisable === true && { paddingBottom: ResponsiveSizeWp(20), }}
            >
                <ViewShot
                    ref={_container}
                    style={[styles.container, styles.contentContainer, { marginTop: -ResponsiveSizeWp(20), }]}
                >
                    {
                        data?.transactionId &&
                        <TouchableOpacity
                            style={[styles.cardContainer, { flexDirection: 'row', alignItems: 'center', }]}
                            activeOpacity={1}
                            onPress={handleCopyPress}
                        >
                            <Text style={styles.typeText} numberOfLines={1}>{'Transaction ID'}</Text>

                            <Text style={[styles.amountText, { color: COLOR.WHITE_40 }]} numberOfLines={1}>{data?.transactionId}</Text>

                            <MaterialIcons
                                name='content-copy'
                                size={ResponsiveSizeWp(18)}
                                color={COLOR.WHITE_40}
                            />
                        </TouchableOpacity>
                    }

                    <View style={[styles.cardContainer, { flexDirection: 'row', alignItems: 'center', }]}>
                        <View
                            style={[
                                styles.iconContainer, data?.isSelf && { backgroundColor: COLOR.LIGHTGREY, },
                                data?.expenseCategory?.color && { backgroundColor: data?.expenseCategory?.color },
                                data?.incomeCategory?.color && { backgroundColor: data?.incomeCategory?.color },
                            ]}
                        >
                            <View
                                style={[
                                    styles.iconCircle,
                                    data?.expenseCategory?.icon?.color && { backgroundColor: data?.expenseCategory?.icon?.color },
                                    data?.incomeCategory?.icon?.color && { backgroundColor: data?.incomeCategory?.icon?.color },
                                ]}
                            >
                                {
                                    data?.isSelf ?
                                        <FontAwesome6
                                            name='repeat'
                                            size={ResponsiveSizeWp(12)}
                                            color={COLOR.LIGHTGREY}
                                        />
                                        :
                                        data?.incomeCategory?.icon ?
                                            <CategoryIcon icon={{ ...data?.incomeCategory?.icon, color: data?.incomeCategory?.color }} />
                                            :
                                            data?.expenseCategory?.icon ?
                                                <CategoryIcon icon={{ ...data?.expenseCategory?.icon, color: data?.expenseCategory?.color }} />
                                                :
                                                <FontAwesome5
                                                    name='rupee-sign'
                                                    size={ResponsiveSizeWp(12)}
                                                    color={COLOR.GREEN}
                                                />
                                }
                            </View>
                        </View>
                        <Text style={styles.typeText} numberOfLines={1}>{data?.expenseCategory?.name ?? data?.incomeCategory?.name ?? data?.transType}</Text>
                        <Text style={[styles.amountText, data?.isExpense && { color: COLOR.TOMETO_LIGHT }, data?.isSelf && { color: COLOR.LIGHTGREY_2 }]} numberOfLines={1}>{data?.formattedAmount}</Text>
                    </View>

                    <View style={[styles.cardContainer]}>
                        <View style={styles.descContainer}>
                            <Text style={styles.descText}>{data?.desc}</Text>
                        </View>
                        {data?.formattedDate && <Text style={styles.dateText} numberOfLines={1}>{data?.formattedDate}</Text>}
                    </View>

                    <View style={styles.walletsContainer}>
                        {
                            data?.fromWallet && data?.fromWalletInfo &&
                            <>
                                <WalletCard data={data?.fromWalletInfo} transactionAmount={data?.amount} />
                                {
                                    colors?.length >= 2 ?
                                        <MaskedView maskElement={
                                            <FontAwesome6
                                                name={'arrow-right-long'}
                                                color={COLOR.WHITE}
                                                size={ResponsiveSizeWp(20)}
                                            />
                                        }>
                                            <LinearGradient
                                                useAngle
                                                angle={90}
                                                colors={colors}
                                            >
                                                <FontAwesome6
                                                    name={'arrow-right-long'}
                                                    color={COLOR.TRANSPARANT}
                                                    size={ResponsiveSizeWp(20)}
                                                />
                                            </LinearGradient>
                                        </MaskedView>
                                        :
                                        <FontAwesome6
                                            name={'arrow-right-long'}
                                            color={COLOR.LIGHTGREY}
                                            size={ResponsiveSizeWp(20)}
                                        />
                                }
                            </>
                        }
                        <WalletCard data={data?.walletInfo} transactionAmount={data?.amount} />
                    </View>

                    {
                        data?.mode === TRANSACTION_MODES[1]?.id && data?.splitWith?.length > 0 &&
                        <SplitWith
                            isExpense={data?.isExpense}
                            data={data?.splitWith}
                            disabled={data?.allActionDisable}
                        />
                    }

                    {data?.formattedCreatedAt && <Text style={styles.createdAtText} numberOfLines={1}>{data?.formattedCreatedAt}</Text>}
                </ViewShot>

                <TrancationDetailBannerAd />
            </ScrollView>

            {
                data?.allActionDisable !== true && actionNotAllowed &&
                <Text style={styles.actionNotAllowedText} numberOfLines={1}>
                    {`Changes on this transaction are not allowed at this time.`}
                </Text>
            }

            {
                data?.allActionDisable !== true && data?.actionAllowed && !actionNotAllowed &&
                <View style={styles.actionButtonContainer}>
                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: COLOR.RED }]}
                        onPress={handleDeletePress}
                    >
                        <FontAwesome5
                            name='trash'
                            size={ResponsiveSizeWp(18)}
                            color={COLOR.WHITE}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: COLOR.GREEN }]}
                        onPress={handleEditPress}
                    >
                        <MaterialIcons
                            name='edit-document'
                            size={ResponsiveSizeWp(23)}
                            color={COLOR.WHITE}
                        />
                    </TouchableOpacity>
                </View>
            }

            {loading === true && confirmationVisible !== true && alertVisibility !== true && <LoadingModal visible={loading && !confirmationVisible && !alertVisibility} />}

            {
                loading !== true && confirmationVisible !== true && alertVisibility === true &&
                <WarningModal
                    visible={alertVisibility}
                    title={alertData?.title}
                    desc={alertData?.message}
                    onDismiss={handleModalDissmiss}
                />
            }

            {
                loading !== true && confirmationVisible === true && alertVisibility !== true &&
                <ConfirmationModal
                    visible={confirmationVisible}
                    title={'Remove Transaction'}
                    desc={`This action will remove the transaction. Continue?`}
                    onDismiss={handleConfirmationDissmiss}
                    onDonePress={handleConfirmationPress}
                />
            }
        </View>
    )
}

export default TransactionDetailScreen