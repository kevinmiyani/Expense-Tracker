import { Animated, StyleSheet, } from 'react-native'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import FriendCard from './FriendCard';
import { ResponsiveSizeWp } from '../../helpers/responsive';

const element = ResponsiveSizeWp(10 + 60 + 10 + 15);

const FriendList = ({
    data,
    animated,
    style,
    contentContainerStyle,
    onScroll = () => { },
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
        <FriendCard
            index={index}
            data={item}
            scrollY={scrollY}
            height={element}
            noOfItems={noOfItem}
            animated={animated}
        />, [data, element, scrollY, noOfItem, animated])

    return (
        (Array.isArray(data) && data?.length > 0) ?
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

export default memo(FriendList)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainerStyle: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        paddingBottom: ResponsiveSizeWp(25),
    },
})