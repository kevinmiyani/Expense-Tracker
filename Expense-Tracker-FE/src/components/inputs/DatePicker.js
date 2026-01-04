import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useState } from 'react'
import DateTimePicker from 'react-native-modal-datetime-picker'
import moment from 'moment';
import { COLOR } from '../../helpers/colors';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import { FontFamily } from '../../helpers/fonts';
import Placeholder from '../Placeholder';
import { DATE_DISPLAY_FORMAT, DATE_STORE_FORMAT } from '../../helpers/helper';

const DatePicker = ({
    placeholder,
    optional,
    date,
    minDate,
    maxDate,
    setSelectedDate = () => { },
}) => {
    const [modalVisible, setModalVisible] = useState(false);

    const formattedDate = date ? moment(new Date(date)).format(DATE_DISPLAY_FORMAT) : moment(new Date()).format(DATE_DISPLAY_FORMAT);

    const showPicker = () => {
        setModalVisible(true);
    };

    const hidePicker = () => {
        setModalVisible(false);
    };

    const handleConfirm = (date) => {
        hidePicker();
        setSelectedDate(moment(new Date(date)).format(DATE_STORE_FORMAT));
    };
    return (

        <>
            <View style={[styles.container]}>
                <Placeholder placeholder={placeholder} optional={optional} />
                <TouchableOpacity
                    style={[styles.button]}
                    onPress={showPicker}
                    activeOpacity={1}
                >

                    <Text style={[styles.buttonText]} numberOfLines={1}>
                        {formattedDate}
                    </Text>
                </TouchableOpacity>
            </View>

            <DateTimePicker
                date={date ? new Date(date) : new Date()}
                isVisible={modalVisible}
                mode="date"
                onConfirm={handleConfirm}
                onCancel={hidePicker}
                minimumDate={new Date(minDate)}
                maximumDate={new Date(maxDate)}
                buttonTextColorIOS={COLOR.SECONDARY}
                display='inline'
                accentColor={COLOR.SECONDARY}
            />
        </>
    )
}

export default memo(DatePicker)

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
        justifyContent: 'center',
    },
    buttonText: {
        color: COLOR.WHITE,
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(15),
    },
})