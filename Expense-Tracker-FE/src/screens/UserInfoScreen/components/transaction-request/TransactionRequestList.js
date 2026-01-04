import { ActivityIndicator, Animated, StyleSheet, } from 'react-native'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ResponsiveSizeWp } from '../../../../helpers/responsive';
import { COLOR } from '../../../../helpers/colors';
import TransactionRequestCard from './TransactionRequestCard';

const element = ResponsiveSizeWp(12 + 45 + 12 + 15);

const TransactionRequestList = ({
    loading,
    showFooter,
    data,
    animated,
    style,
    contentContainerStyle,
    onScroll = () => { },
    ListFooterComponent,
    listEmptyPlaceholder,
}) => {
    const ref = useRef();
    const totalNoOfItems = useRef(0);
    const scrollY = useRef(new Animated.Value(0)).current;
    const [noOfItem, setNoOfItems] = useState(0);

    useEffect(() => {
        if (totalNoOfItems?.current >= data?.length) {
            setTimeout(() => {
                ref?.current?.scrollToOffset({ offset: 1, });
                ref?.current?.scrollToOffset({ offset: 0, });
                scrollY.setValue(0);
            }, 100);
        }
        if (totalNoOfItems.current !== data?.length) totalNoOfItems.current = data?.length;
    }, [data?.length])

    const renderItem = useCallback(({ item, index }) =>
        <TransactionRequestCard
            index={index}
            data={item}
            scrollY={scrollY}
            height={element}
            noOfItems={noOfItem}
            animated={animated}
        />, [data, element, scrollY, noOfItem, animated])

    return (
        ((Array.isArray(data) && data?.length > 0) || loading || showFooter) ?
            <Animated.FlatList
                ref={ref}
                data={data ?? []}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                style={[styles.container, style && style]}
                contentContainerStyle={[styles.contentContainerStyle, contentContainerStyle && contentContainerStyle]}
                onScroll={
                    Animated.event(
                        [
                            {
                                nativeEvent: {
                                    contentOffset: {
                                        y: scrollY,
                                    }
                                },
                            },
                        ],
                        {
                            useNativeDriver: true,
                            listener: onScroll,
                        }
                    )
                }
                ListFooterComponent={
                    ListFooterComponent ? ListFooterComponent :
                        (loading || showFooter) && <ActivityIndicator size={'small'} style={{ marginVertical: ResponsiveSizeWp(20), }} color={COLOR.SECONDARY} />
                }
                onLayout={(layout) => {
                    const items = layout?.nativeEvent?.layout?.height ? Math?.ceil(layout?.nativeEvent?.layout?.height / element) : 0;
                    setNoOfItems(pre => {
                        if (items !== pre) {
                            ref?.current?.scrollToOffset({ offset: 1 });
                            ref?.current?.scrollToOffset({ offset: 0 });
                            scrollY.setValue(0);
                        };
                        return items;
                    });
                }}
            />
            :
            listEmptyPlaceholder || <></>
    )
}

export default memo(TransactionRequestList)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainerStyle: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        paddingBottom: ResponsiveSizeWp(20),
    },
})