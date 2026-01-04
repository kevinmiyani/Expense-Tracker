import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react'
import Placeholder from '../../../components/Placeholder'
import { COLOR } from '../../../helpers/colors'
import { ResponsiveSizeWp, useBottomPadding } from '../../../helpers/responsive'
import VectorIcons from '../../../helpers/vector-icons'
import { SPLIT_DISTRIBUTION } from '../../../helpers/helper'
import UserCard from './UserCard'
import BottomSheet from '../../../components/bottomsheet/BottomSheet'
import { FontFamily } from '../../../helpers/fonts'
import { compareString, formateUserDataForSplit } from '../../../helpers/helper-functions'
import UserProfileButton from './UserProfileButton'
import ScanButton from './ScanButton'
import ScannerModal from '../../../components/qr-scanner/ScannerModal'
import Searchbar from '../../../components/Searchbar'

const getSplitParts = (list = []) => list?.reduce((total, item) => total + (parseInt(item?.parts) || 0), 0);

const SplitWith = ({
    data = [],
    splitDistribution,
    amount,

    members = [],
    onChange = () => { },
}) => {
    const bottomSpace = useBottomPadding();

    const [selectionListVisible, setSelectionListVisible] = useState(false);
    const [scanModalVisible, setScanModalVisible] = useState(false);
    const [totalWidth, setTotalWidth] = useState(0);
    const [search, setSearch] = useState('');

    const { title, list: allMembers, } = members || {};

    const [list, setList] = useState(allMembers);

    const cardWidth = useMemo(() => {
        switch (splitDistribution) {
            case SPLIT_DISTRIBUTION[0].id:
                return (totalWidth - ResponsiveSizeWp(10)) / 2;
            case SPLIT_DISTRIBUTION[1].id:
                return (totalWidth - ResponsiveSizeWp(10)) / 2;
            case SPLIT_DISTRIBUTION[2].id:
                return (totalWidth - ResponsiveSizeWp(10)) / 2;
            default:
                return (totalWidth - ResponsiveSizeWp(10)) / 2;
        }
    }, [totalWidth, splitDistribution])

    useEffect(() => {
        switch (splitDistribution) {
            case SPLIT_DISTRIBUTION[0].id:
                equallySplit({ amount, data });
                break;
            case SPLIT_DISTRIBUTION[1].id:
                partsSplit({ amount, data });
                break;
        }
    }, [amount, splitDistribution, data?.length])

    useEffect(() => {
        if (search?.trim() === '') setList(allMembers)
        else setList(allMembers?.filter((member => compareString(member?.name, search))))
    }, [allMembers, search])

    const equallySplit = useCallback(({ amount, data }) => {
        try {
            const oldSplits = data;
            const totalSplits = oldSplits?.length || 1;
            const splittedAmount = (amount || 0) / totalSplits;
            const newSplits = oldSplits?.map(user => ({ ...user, amount: Math.floor(splittedAmount)?.toString(), parts: 1, }));
            onChange(newSplits);
        } catch (error) {
            console.log(`equallySplit: ${error}`);
        }
    }, [data, amount])

    const partsSplit = useCallback(({ amount, data }) => {
        try {
            const oldSplits = data;
            const totalSplits = getSplitParts(oldSplits) || 1;
            const splittedAmount = (amount || 0) / totalSplits;
            const newSplits = oldSplits?.map(user => ({ ...user, amount: Math.floor(splittedAmount * (user?.parts || 0))?.toString() }));
            onChange(newSplits);
        } catch (error) {
            console.log(`partsSplit: ${error}`);
        }
    }, [data, amount])

    const handleAddPress = useCallback(() => { setSelectionListVisible(true); }, [])

    const handleSelectionListDismiss = useCallback(() => { setSelectionListVisible(false); }, [])

    const handleMemberRemove = useCallback((user) => {
        onChange(data?.filter(info => info?._id !== user?._id));
    }, [data])

    const handleMemberAdd = useCallback((user) => {
        if (!data?.some(info => info?._id === user?._id)) onChange([...data, formateUserDataForSplit(user)]);
        if (scanModalVisible) handleScanModalDismiss();
    }, [data, scanModalVisible])

    const checkAdded = useCallback((user) => data?.some(info => info?._id === user?._id), [data])

    const hadleAmountChange = useCallback((user) => {
        try {
            const newData = data?.map(info => info?._id === user?._id ? user : info)
            onChange(newData);
        } catch (error) {
            console.log(`hadleAmountChange: ${error}`);
        }
    }, [data])

    const hadlePartsChange = useCallback((user) => {
        try {
            partsSplit({ amount, data: data?.map(info => info?._id === user?._id ? user : info) });
        } catch (error) {
            console.log(`hadlePartsChange: ${error}`);
        }
    }, [data, amount])

    const handleScanPress = useCallback(() => {
        setSelectionListVisible(false);
        setScanModalVisible(true);
    }, []);

    const handleScanModalDismiss = useCallback(() => {
        setScanModalVisible(false);
    }, [])

    return (
        <>
            <View style={[styles.container]}>
                <View style={styles.titleContainer}>
                    <Placeholder placeholder={'Split With'} />

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleAddPress}
                    >
                        <VectorIcons.Feather
                            name={'plus'}
                            color={COLOR.PRIMARY}
                            size={ResponsiveSizeWp(20)}
                        />
                    </TouchableOpacity>
                </View>

                <View
                    style={styles.userContainer}
                    onLayout={layout => { if (totalWidth === 0) setTotalWidth(layout.nativeEvent.layout.width) }}
                >
                    {
                        cardWidth > 0 && data?.map((user, index) =>
                            <UserCard
                                key={index}
                                data={user}
                                width={cardWidth}
                                splitDistribution={splitDistribution}
                                onRemovePress={handleMemberRemove}
                                onAmountChange={hadleAmountChange}
                                onPartsChange={hadlePartsChange}
                            />
                        )
                    }
                </View>
            </View>

            {
                selectionListVisible && scanModalVisible === false &&
                <BottomSheet
                    visible={selectionListVisible}
                    onDismiss={handleSelectionListDismiss}
                    fullView
                >
                    <View style={{ flex: 1, }}>
                        <Text style={styles.titleText} numberOfLines={1} ellipsizeMode='middle'>
                            {title}
                        </Text>

                        <View style={styles.searchContainer}>
                            <Searchbar
                                value={search}
                                onChangeText={setSearch}
                                placeholder={`Search`}
                            />
                        </View>

                        <FlatList
                            data={[null, ...list]}
                            keyExtractor={(item, index) => index.toString()}
                            contentContainerStyle={{
                                paddingHorizontal: ResponsiveSizeWp(20),
                                paddingBottom: bottomSpace,
                            }}
                            renderItem={({ item }) =>
                                item ?
                                    <UserProfileButton
                                        data={item}
                                        width={totalWidth / 3}
                                        isAdded={checkAdded(item)}
                                        onAddPress={handleMemberAdd}
                                        onRemovePress={handleMemberRemove}
                                    />
                                    :
                                    <ScanButton
                                        width={totalWidth / 3}
                                        onPress={handleScanPress}
                                    />
                            }
                            numColumns={3}
                        />
                    </View>
                </BottomSheet>
            }

            {
                scanModalVisible && selectionListVisible === false &&
                <ScannerModal
                    visible={scanModalVisible}
                    forSplit
                    onDismiss={handleScanModalDismiss}
                    onAddToSplitPress={handleMemberAdd}
                />
            }
        </>
    )
}

export default memo(SplitWith)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: ResponsiveSizeWp(10),
    },
    titleContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    addButton: {
        backgroundColor: COLOR.SECONDARY_LIGHT,
        width: ResponsiveSizeWp(30),
        aspectRatio: 1 / 1,
        borderRadius: ResponsiveSizeWp(30),
        justifyContent: 'center',
        alignItems: 'center',
    },
    userContainer: {
        width: '100%',
        flexWrap: 'wrap',
        flexDirection: 'row',
        gap: ResponsiveSizeWp(10),
    },
    titleText: {
        width: '100%',
        textAlign: 'center',
        paddingHorizontal: ResponsiveSizeWp(25),
        fontFamily: FontFamily.Medium,
        fontSize: ResponsiveSizeWp(17),
        color: COLOR.LIGHTGREY_2,
        marginBottom: ResponsiveSizeWp(5),
    },
    searchContainer: {
        paddingHorizontal: ResponsiveSizeWp(20),
        marginBottom: ResponsiveSizeWp(10),
        marginTop: ResponsiveSizeWp(5),
    },
})