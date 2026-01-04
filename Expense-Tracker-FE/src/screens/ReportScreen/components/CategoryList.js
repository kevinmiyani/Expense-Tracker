import { Animated, StyleSheet, Text, } from 'react-native'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { FontFamily } from '../../../helpers/fonts';
import { COLOR } from '../../../helpers/colors';
import CategoryCard from './CategoryCard';

const element = ResponsiveSizeWp(12 + 40 + 12 + 15);

const CategoryList = ({
    title,
    data = [],
    animated,
    style,
    contentContainerStyle,
    categories = [],
    onScroll = () => { },
}) => {
    const ref = useRef();
    const scrollY = useRef(new Animated.Value(0)).current;
    const [noOfItem, setNoOfItems] = useState(0);

    useEffect(() => {
        setTimeout(() => {
            ref?.current?.scrollToOffset({ offset: 1, });
            ref?.current?.scrollToOffset({ offset: 0, });
            scrollY.setValue(0);
        }, 100);
    }, [data.length])

    const renderItem = useCallback(({ item, index }) =>
        <CategoryCard
            index={index}
            data={item}
            scrollY={scrollY}
            height={element}
            noOfItems={noOfItem}
            animated={animated}
            categories={categories}
        />, [data, element, scrollY, noOfItem, animated, categories])

    return (
        <>
            {
                title &&
                <Text style={styles.titleText}>
                    {`${title} Ranking`}
                </Text>
            }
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
        </>
    )
}

export default memo(CategoryList)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainerStyle: {
        paddingHorizontal: ResponsiveSizeWp(20),
        gap: ResponsiveSizeWp(15),
        paddingBottom: ResponsiveSizeWp(20),
    },
    titleText: {
        paddingHorizontal: ResponsiveSizeWp(20),
        color: COLOR.WHITE,
        fontFamily: FontFamily.Bold,
        fontSize: ResponsiveSizeWp(17),
    },
})