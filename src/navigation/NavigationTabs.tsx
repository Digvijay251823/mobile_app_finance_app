import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import Home from '../screen/Game/Home';
import { useThemeColor } from '../hooks/useThemeColor';
import TabBarButton from './NavButton';
import Leaderboard from '../screen/leaderboard';
import ProfilePage from '../screen/profile';
import Analytics from '../screen/analytics';
import NotificationScreen from '../screen/Notification';
import { useDefaultStyles } from '../hooks/useDefaultStyles';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    const borderColor = useThemeColor({ dark: "rgb(64 64 64)", light: "rgb(229 229 229)" }, "background")
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: [styles.tabBar, { backgroundColor: background, borderTopWidth: 2, borderColor: borderColor }],
                tabBarShowLabel: false, // Hide labels
                headerShown: false,
            }}
        >

            {/* Special Home Button (Floating & Animated) */}
            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="Home" color="#F58024" />,
                }}
            />


            {/* Leaderboard Tab */}
            <Tab.Screen
                name="Leaderboard"
                component={Leaderboard}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="Leaderboard" color="#F58024" />,
                }}
            />
            {/* Profile Tab */}
            <Tab.Screen
                name="Profile"
                component={ProfilePage}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="Profile" color="#F58024" />,
                }}
            />
            {/* Analytics Tab */}
            <Tab.Screen
                name="Analytics"
                component={Analytics}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="Analytics" color="#F58024" />,
                }}
            />

            {/* Notifications Tab */}
            <Tab.Screen
                name="Notifications"
                component={NotificationScreen}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="Notification" color="#F58024" />,
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        position: "absolute",
        left: 20,
        right: 20,
        height: 70,
        alignItems: "center",
        justifyContent: "center",
    },

});