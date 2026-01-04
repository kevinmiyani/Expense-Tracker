import {
    KeyboardAvoidingView,
    View,
} from 'react-native'
import React from 'react'
import useScreenHooks from './FriendsScreen.Hooks';
import { styles } from './styles';
import ScreenHeader from '../../components/ScreenHeader';
import Searchbar from '../../components/Searchbar';
import { iOS_Device, ResponsiveSizeWp } from '../../helpers/responsive';
import ScanButton from '../../components/qr-scanner/ScanButton';
import FriendList from '../../components/friend/FriendList';
import EmptyPlacholder from '../../components/EmptyPlacholder';

const FriendsScreen = () => {

    const {
        topSpace,
        search,
        data,

        setSearch,
    } = useScreenHooks();

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: topSpace }]}
            behavior={iOS_Device ? 'padding' : 'height'}
        >
            <ScreenHeader title={'Friends'}>
                <ScanButton />
            </ScreenHeader>

            <View style={{ paddingHorizontal: ResponsiveSizeWp(20), width: '100%', }}>
                <Searchbar
                    placeholder='Search friends'
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <FriendList
                data={data}
                animated
                contentContainerStyle={styles.listContentContainerStyle}
                listEmptyPlaceholder={
                    <EmptyPlacholder
                        icon={search?.trim() === '' ?
                            ({
                                icon: 'FontAwesome5',
                                name: 'user-friends',
                                size: ResponsiveSizeWp(23),
                            })
                            :
                            ({
                                icon: 'MaterialIcons',
                                name: 'search-off',
                                size: ResponsiveSizeWp(35),
                            })
                        }
                        message={search?.trim() === '' ? `You don't have any friends yet.\nStart by adding or inviting one.` : `No friends found for "${search?.trim()}".\nTry a different name or invite someone new.`}
                        actionText={search?.trim() !== '' && `Clear Search`}
                        action={search?.trim() !== '' && (() => setSearch(''))}
                    />
                }
                R
            />
        </KeyboardAvoidingView>
    )
}

export default FriendsScreen