import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useEffect, useRef, useState } from 'react'
import UserCard from './UserCard';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import VectorIcons from '../../../helpers/vector-icons';
import { formateAmount } from '../../../helpers/helper-functions';

const SplitList = ({
    data,
    isExpense,
    disabled,
}) => {
    const animation = useRef(new Animated.Value(0)).current;
    const { data: list, title, totalAmount, sign, total, color } = data;

    const [expended, setExpended] = useState(false);

    const rotate = animation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    useEffect(() => {
        if (expended) {
            Animated.timing(animation, {
                toValue: 1,
                useNativeDriver: true,
                duration: 200,
            }).start();
        } else {
            Animated.timing(animation, {
                toValue: 0,
                useNativeDriver: true,
                duration: 200,
            }).start();
        }
    }, [expended])

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.titleContainer}
                activeOpacity={1}
                onPress={() => { setExpended(pre => !pre) }}
            >
                <Text style={styles.titleText}>
                    {`${title} `}
                    <Text style={styles.totalText}>
                        ({total})
                    </Text>
                </Text>

                <Text style={[styles.amountText, { color: color }]}>
                    {formateAmount(totalAmount)}
                </Text>

                <Animated.View
                    style={[
                        styles.arrowContainer,
                        { transform: [{ rotate: rotate }] },
                    ]}
                >
                    <VectorIcons.Ionicons
                        name="chevron-down"
                        size={ResponsiveSizeWp(20)}
                        color={COLOR.WHITE_40}
                    />
                </Animated.View>
            </TouchableOpacity>

            {
                expended === true &&
                <View style={styles.container}>
                    {
                        list?.map((user, index) =>
                            <UserCard
                                key={index}
                                data={user}
                                isExpense={isExpense}
                                disabled={disabled}
                            />
                        )
                    }
                </View>
            }
        </View>
    )
}

export default memo(SplitList)

const styles = StyleSheet.create({
    titleContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ResponsiveSizeWp(5),
        marginTop: ResponsiveSizeWp(5),
    },
    titleText: {
        flex: 1,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(13),
        color: COLOR.WHITE,
    },
    totalText: {
        fontFamily: FontFamily.SemiBold,
        color: COLOR.WHITE_40,
    },
    amountText: {
        fontFamily: FontFamily.SemiBold,
        fontSize: ResponsiveSizeWp(14),
        color: COLOR.WHITE,
    },
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
    }
})