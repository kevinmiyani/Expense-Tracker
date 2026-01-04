import { StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo, useCallback } from 'react'
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { Screens } from '../../../navigation/helper';
import { useNavigation } from '@react-navigation/native';
import VectorIcons from '../../../helpers/vector-icons';
import AnimatedIcon from '../../../components/AnimatedIcon';

const EditButton = ({
    data,
}) => {
    const navigation = useNavigation();

    const onPress = useCallback(() => {
        navigation.navigate(Screens.ManageWalletScreen, { data });
    }, [data])

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
        >
            <AnimatedIcon size={ResponsiveSizeWp(30)}>
                <VectorIcons.Feather
                    name={'edit-2'}
                    size={ResponsiveSizeWp(12)}
                    color={COLOR.SECONDARY_LIGHT}
                />
            </AnimatedIcon>
        </TouchableOpacity>
    )
}

export default memo(EditButton)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: ResponsiveSizeWp(30),
        aspectRatio: 1 / 1,
    },
})