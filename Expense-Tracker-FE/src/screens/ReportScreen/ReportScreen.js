import {
    Animated,
    Text,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './ReportScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import PieChart from './components/PieChart';
import CategoryList from './components/CategoryList';
import EmptyPlacholder from '../../components/EmptyPlacholder';
import { ResponsiveSizeWp, screenWidth } from '../../helpers/responsive';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, } from '../../helpers/helper';
import TransactionTypeSelection from './components/TransactionTypeSelection';
import BottomBannerAdWrapper from '../../components/ads/BottomBannerAdWrapper';

const ReportScreen = () => {

    const {
        _pageRef,
        scrollX,
        topSpace,
        expenses,
        incomes,
        title,

        handleTransactionTypeChange,
        handleScollEnd,
    } = useScreenHooks();

    return (
        <BottomBannerAdWrapper>

            <View style={[styles.container, { paddingTop: topSpace }]}>
                <ScreenHeader title={'Report'} />
                {
                    title &&
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>
                            {`${title} by Category`}
                        </Text>

                        <TransactionTypeSelection
                            postion={scrollX}
                            onChange={handleTransactionTypeChange}
                        />
                    </View>
                }

                <Animated.ScrollView
                    ref={_pageRef}
                    style={{ flex: 1, }}
                    contentContainerStyle={styles.contentContainer}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    bounces={false}
                    pagingEnabled={true}
                    scrollEventThrottle={16}
                    onScroll={
                        Animated.event(
                            [
                                {
                                    nativeEvent: {
                                        contentOffset: {
                                            x: scrollX,
                                        }
                                    },
                                },
                            ],
                            {
                                useNativeDriver: true,
                                listener: () => { },
                            }
                        )
                    }
                    onMomentumScrollEnd={handleScollEnd}
                >
                    <View style={styles.pageStyle}>
                        {
                            expenses?.length > 0 ?
                                <>
                                    <PieChart title={`Expense`} data={expenses} />

                                    <CategoryList
                                        title={`Expense`}
                                        data={expenses}
                                        animated={true}
                                        categories={EXPENSE_CATEGORIES}
                                    />
                                </>
                                :
                                <EmptyPlacholder
                                    icon={{
                                        icon: 'FontAwesome6',
                                        name: 'chart-pie',
                                        size: ResponsiveSizeWp(28),
                                    }}
                                    message={`You haven't recorded any expenses yet.\nAdd one to see your report.`}
                                    style={{ paddingTop: ResponsiveSizeWp(80) }}
                                />
                        }
                    </View>

                    <View style={styles.pageStyle}>
                        {
                            incomes?.length > 0 ?
                                <>
                                    <PieChart title={`Income`} data={incomes} />

                                    <CategoryList
                                        title={`Income`}
                                        data={incomes}
                                        animated={true}
                                        categories={INCOME_CATEGORIES}
                                    />
                                </>
                                :
                                <EmptyPlacholder
                                    icon={{
                                        icon: 'FontAwesome6',
                                        name: 'chart-pie',
                                        size: ResponsiveSizeWp(28),
                                    }}
                                    message={`You haven't recorded any incomes yet.\nAdd one to see your report.`}
                                    style={{ paddingTop: ResponsiveSizeWp(80) }}
                                />
                        }
                    </View>
                </Animated.ScrollView>
            </View>
        </BottomBannerAdWrapper>
    )
}

export default ReportScreen