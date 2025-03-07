import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import TransactionHistoryScreen from "../../screen/Game/TransactionHistory/TransactionHistory";
import PortfolioScreen from "../../screen/Game/Portfolio/Portfolio";
import Ionicons from "react-native-vector-icons/Ionicons"; // Using Expo icons for styling
import Play from "../../screen/Game/Play";
import { useThemeColor } from "../../hooks/useThemeColor";
import { StyleSheet } from "react-native";
import TabBarButton from "../NavButton";

const Tab = createBottomTabNavigator();

const GameTabs = () => {
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background")
    const borderColor = useThemeColor({ dark: "rgb(64 64 64)", light: "rgb(229 229 229)" }, "background")
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: [styles.tabBar, { backgroundColor: background, borderTopWidth: 2, borderColor: borderColor }],
                tabBarShowLabel: false, // Hide labels
                tabBarIcon: ({ color, size }) => {
                    let iconName;
                    if (route.name === "game") {
                        iconName = "bar-chart-outline";
                    } else if (route.name === "transactions") {
                        iconName = "swap-horizontal-outline";
                    } else if (route.name === "portfolio") {
                        iconName = "briefcase-outline";
                    }
                    return <Ionicons name={String(iconName)} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#F58024",
                tabBarInactiveTintColor: "gray",
            })}
        >
            <Tab.Screen name="play" component={Play}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="game" color="#F58024" />,
                }}
            />
            <Tab.Screen name="portfolio" component={PortfolioScreen}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="portfolio" color="#F58024" />,
                }}
            />
            <Tab.Screen name="transactions" component={TransactionHistoryScreen}
                options={{
                    tabBarButton: (props) => <TabBarButton {...props} routeName="transactions" color="#F58024" />,
                }}
            />
        </Tab.Navigator>
    );
};

export default GameTabs;

const styles = StyleSheet.create({
    tabBar: {
        left: 20,
        right: 20,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },

})
