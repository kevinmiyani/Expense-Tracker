import { Image, StyleSheet, Text, TouchableOpacity, View, } from 'react-native'
import React, { memo } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import { SCANNER_ICON } from '../../../assets/assets'
import AnimatedIcon from '../../../components/AnimatedIcon'

const ScanButton = ({
    width,
    onPress = () => { },
}) => {
    return (
        <View style={[styles.wrapper, { width: width }]}>
            <TouchableOpacity
                style={[styles.container]}
                onPress={onPress}
                activeOpacity={1}
            >
                <AnimatedIcon size={ResponsiveSizeWp(52)}>
                    <Image
                        source={SCANNER_ICON}
                        style={styles.image}
                        resizeMode='cover'
                    />
                </AnimatedIcon>

                <Text style={styles.name} numberOfLines={1}>
                    {`Add New`}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(ScanButton)

const styles = StyleSheet.create({
    wrapper: {
        alignItems: 'center',
    },
    container: {
        minWidth: '60%',
        alignItems: 'center',
        gap: ResponsiveSizeWp(10),
        paddingBottom: ResponsiveSizeWp(10),
        paddingTop: ResponsiveSizeWp(1),
        paddingHorizontal: ResponsiveSizeWp(10),
    },
    image: {
        tintColor: COLOR.SECONDARY_LIGHT,
        height: ResponsiveSizeWp(26),
        aspectRatio: 1 / 1,
    },
    name: {
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
        marginTop: -ResponsiveSizeWp(9),
    },
})