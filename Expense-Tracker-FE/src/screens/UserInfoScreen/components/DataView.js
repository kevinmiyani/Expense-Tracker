import { Animated, StyleSheet, View } from 'react-native'
import React, { memo, useCallback, useRef } from 'react'
import { ResponsiveSizeWp, screenWidth } from '../../../helpers/responsive';
import Tabs from './Tabs';
import EmptyPlacholder from '../../../components/EmptyPlacholder';
import TransactionPage from './transaction/TransactionPage';
import TransactionRequestPage from './transaction-request/TransactionRequestPage';

const DataView = ({
    data,
}) => {
    const _pageRef = useRef();
    const scrollX = useRef(new Animated.Value(0)).current;

    const handleTransactionTypeChange = useCallback((position) => {
        _pageRef?.current?.scrollTo({ x: position, animated: true, });
    }, [])

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <Tabs
                    postion={scrollX}
                    onChange={handleTransactionTypeChange}
                />
            </View>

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
            >
                <View style={styles.pageStyle}>
                    <TransactionPage
                        friendId={data?._id}
                        name={data?.name}
                    />
                </View>

                <View style={styles.pageStyle}>
                    <TransactionRequestPage
                        friendId={data?._id}
                        name={data?.name}
                    />
                </View>
            </Animated.ScrollView>
        </View>
    )
}

export default memo(DataView)

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        width: '100%',
        gap: ResponsiveSizeWp(5),
    },
    container: {
        width: '100%',
        paddingHorizontal: ResponsiveSizeWp(20),
    },
    pageStyle: {
        width: screenWidth,
        height: '100%',
        gap: ResponsiveSizeWp(12),
    },
    contentContainer: {
        height: '100%',
        paddingTop: ResponsiveSizeWp(12),
    },
})