import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { BottomTabBar } from './BottomTabBar';
import { COLOR } from '../../helpers/colors';
import { Screens } from '../helper';
import HomeScreen from '../../screens/HomeScreen/HomeScreen';
import { ResponsiveSizeWp } from '../../helpers/responsive';
import WalletsScreen from '../../screens/WalletsScreen/WalletsScreen';
import { Image } from 'react-native';
import { HOME_FILL } from '../../assets/assets';
import StatisticsScreen from '../../screens/StatisticsScreen/StatisticsScreen';
import CalendarScreen from '../../screens/CalendarScreen/CalendarScreen';

const Tab = createBottomTabNavigator();

const TabBar = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: COLOR.TRANSPARANT,
                },
                tabBarShowLabel: false,
                headerShown: false,
            }}
            tabBar={(props) => (<BottomTabBar {...props} />)}
        >
            {
                TabScreens.map((screen, i) =>
                    <Tab.Screen
                        key={i}
                        name={screen.name}
                        component={screen.component}
                        options={{
                            headerShown: false,
                            params: {
                                icon: screen?.icon,
                                selectedIcon: screen?.selectedIcon,
                            }
                        }}
                    />
                )
            }
        </Tab.Navigator>
    )
}

export default TabBar

const TabScreens = [
    {
        name: Screens.HomeScreen,
        component: HomeScreen,
        icon: <Octicons name={'home'} color={COLOR.GREY_2} size={ResponsiveSizeWp(27)} />,
        selectedIcon: <Image source={HOME_FILL} resizeMode='contain' style={{ width: ResponsiveSizeWp(25), aspectRatio: 1 / 1, tintColor: COLOR.SECONDARY }} />,
    },
    {
        name: Screens.StatisticsScreen,
        component: StatisticsScreen,
        icon: <Ionicons name={'bar-chart-outline'} color={COLOR.GREY_2} size={ResponsiveSizeWp(28)} />,
        selectedIcon: <Ionicons name={'bar-chart'} color={COLOR.SECONDARY} size={ResponsiveSizeWp(28)} />,
    },
    {
        name: Screens.CalendarScreen,
        component: CalendarScreen,
        icon: <Ionicons name={'calendar-clear-outline'} color={COLOR.GREY_2} size={ResponsiveSizeWp(28)} />,
        selectedIcon: <Ionicons name={'calendar-clear'} color={COLOR.SECONDARY} size={ResponsiveSizeWp(28)} />,
    },
    {
        name: Screens.WalletsScreen,
        component: WalletsScreen,
        icon: <Ionicons name={'wallet-outline'} color={COLOR.GREY_2} size={ResponsiveSizeWp(30)} />,
        selectedIcon: <Ionicons name={'wallet'} color={COLOR.SECONDARY} size={ResponsiveSizeWp(30)} />,
    },
]