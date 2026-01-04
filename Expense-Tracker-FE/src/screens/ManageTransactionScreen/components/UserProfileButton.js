import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import { FontFamily } from '../../../helpers/fonts'
import VectorIcons from '../../../helpers/vector-icons'

const UserProfileButton = ({
    data,
    width,
    isAdded,
    onAddPress = () => { },
    onRemovePress = () => { },
}) => {
    const handlePress = () => { isAdded ? onRemovePress(data) : onAddPress(data) }
    return (
        <View style={[styles.wrapper, { width: width }]}>
            <TouchableOpacity
                style={[styles.container]}
                onPress={handlePress}
                activeOpacity={1}
            >
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: data?.image }}
                        style={styles.image}
                        resizeMode='cover'
                    />

                    {
                        isAdded ?
                            <View style={styles.addedContainer}>
                                <View style={styles.addedView}>
                                    <VectorIcons.FontAwesome6
                                        name={'check'}
                                        size={ResponsiveSizeWp(11)}
                                        color={COLOR.PRIMARY}
                                    />
                                </View>
                            </View>
                            :
                            <View style={styles.addedContainer}>
                                <View style={[styles.addedView, { backgroundColor: COLOR.LIGHTGREY_2 }]}>
                                    <VectorIcons.Feather
                                        name={'plus'}
                                        size={ResponsiveSizeWp(13)}
                                        color={COLOR.PRIMARY}
                                    />
                                </View>
                            </View>
                    }
                </View>

                <Text style={styles.name} numberOfLines={1}>
                    {data?.name}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(UserProfileButton)

const styles = StyleSheet.create({
    wrapper: {
        alignItems: 'center',
    },
    container: {
        minWidth: '60%',
        alignItems: 'center',
        gap: ResponsiveSizeWp(10),
        padding: ResponsiveSizeWp(10),
    },
    imageContainer: {
        width: ResponsiveSizeWp(55),
        aspectRatio: 1 / 1,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: ResponsiveSizeWp(55),
    },
    name: {
        fontFamily: FontFamily.Medium,
        color: COLOR.WHITE,
        fontSize: ResponsiveSizeWp(13),
    },
    addedContainer: {
        backgroundColor: COLOR.GREY_3,
        width: ResponsiveSizeWp(21),
        aspectRatio: 1 / 1,
        position: 'absolute',
        zIndex: 1,
        borderRadius: ResponsiveSizeWp(11),
        bottom: -ResponsiveSizeWp(1),
        right: -ResponsiveSizeWp(1),
        justifyContent: 'center',
        alignItems: 'center',
        padding: ResponsiveSizeWp(2),
    },
    addedView: {
        backgroundColor: COLOR.SECONDARY_LIGHT,
        width: '100%',
        height: '100%',
        borderRadius: ResponsiveSizeWp(10),
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: ResponsiveSizeWp(0.5),
        paddingLeft: ResponsiveSizeWp(0.5),
    },
})