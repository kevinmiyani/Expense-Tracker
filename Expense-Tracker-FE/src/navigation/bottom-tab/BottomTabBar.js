import { View, StyleSheet, } from 'react-native'
import React, { memo } from 'react'
import TabButton from './TabButton';
import { COLOR } from '../../helpers/colors';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import BottomBannerAd from '../../components/ads/BottomBannerAd';

export const BottomTabBar = memo((props) => {
    return (
        <View style={styles.wrapper}>
            <BottomBannerAd />
            <View style={[styles.TabBarContainer]}>
                {/* Tab Bar Buttons */}
                {
                    props?.state?.routes?.map((route, i) => {

                        const { options } = props.descriptors[route.key];
                        const focused = props.state.index === i;

                        const onPress = () => {
                            const event = props.navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });
                            if (!focused && !event.defaultPrevented) {
                                props.navigation.navigate(route.name);
                            }
                        };

                        return (
                            <TabButton
                                key={i}
                                data={options?.params}
                                focused={focused}
                                onPress={onPress}
                            />
                        )
                    })
                }
            </View>
        </View>
    )
})

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        backgroundColor: COLOR.PRIMARY,
    },
    TabBarContainer: {
        width: '100%',
        backgroundColor: COLOR.GREY_3,
        flexDirection: 'row',
        overflow: 'hidden',
        borderTopWidth: ResponsiveSizeWp(2),
        borderColor: COLOR.GREY,
    },
})