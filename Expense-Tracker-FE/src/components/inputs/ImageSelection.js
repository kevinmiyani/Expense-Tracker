import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { COLOR } from '../../helpers/colors'
import { ResponsiveSizeWp } from '../../helpers/responsive'
import { FontFamily } from '../../helpers/fonts'
import Feather from 'react-native-vector-icons/Feather'
import { useFilePermissions } from '../../hooks/files/useFilePermissions'
import ImagePicker from 'react-native-image-crop-picker';
import { showToast } from '../../helpers/helper-functions'

const ImageSelection = ({
    withOr,
    onSelected = () => { },
}) => {

    const { requestFilePermission } = useFilePermissions();

    const handleUploadPress = async () => {
        try {
            const storagePermission = await requestFilePermission()
            if (storagePermission) {
                ImagePicker.openPicker({
                    width: 1080,
                    height: 1080,
                    compressImageQuality: 0.9,
                    mediaType: 'photo',
                    cropping: true,
                }).then((res) => {
                    if (res.size > 250000) showToast('Image size must be less then 250 kb.');
                    else onSelected(res);
                });
            }
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <>
            {withOr && <Text style={styles.orText}>OR</Text>}
            <TouchableOpacity
                style={styles.button}
                onPress={handleUploadPress}
            >
                <Feather
                    name={'upload'}
                    color={COLOR.WHITE_40}
                    size={ResponsiveSizeWp(20)}
                />
                <Text style={styles.buttonText} numberOfLines={1}>
                    Upload Image
                </Text>
            </TouchableOpacity>
        </>
    )
}

export default memo(ImageSelection)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
    },
    button: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
        height: ResponsiveSizeWp(55),
        width: '100%',
        borderRadius: ResponsiveSizeWp(18),
        borderColor: COLOR.GREY_2,
        borderWidth: ResponsiveSizeWp(1.5),
        backgroundColor: COLOR.GREY,
        paddingHorizontal: ResponsiveSizeWp(15),
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
    },
    buttonText: {
        color: COLOR.WHITE_40,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
    },
    orText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(13),
        alignSelf: 'center',
    },
})