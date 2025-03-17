import React, { useEffect } from 'react';
import { TouchableOpacity, Animated, StyleSheet, GestureResponderEvent } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import * as Keychain from "react-native-keychain"

interface TabBarButtonProps {
    onPress?: ((event: GestureResponderEvent) => void) | undefined;
    accessibilityState?: any;
    routeName: string;
    color: string;
}

export default function TabBarButton({ onPress = () => { }, accessibilityState, routeName, color }: TabBarButtonProps) {
    const focused = accessibilityState?.selected;
    const scaleAnim = new Animated.Value(focused ? 1.2 : 1);
    const opacityAnim = new Animated.Value(focused ? 1 : 0.6);

    // Animation effect on press
    React.useEffect(() => {
        Animated.timing(scaleAnim, {
            toValue: focused ? 1.2 : 1,
            duration: 200,
            useNativeDriver: true,
        }).start();

        Animated.timing(opacityAnim, {
            toValue: focused ? 1 : 0.6,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [focused]);

    // Choose icon based on route
    const getIconName = () => {
        switch (routeName) {
            case "Profile":
                return "person-circle-outline";
            case "Leaderboard":
                return "trophy-outline";
            case "Home":
                return "game-controller-outline";
            case "Analytics":
                return "bar-chart-outline";
            case "Notification":
                return "notifications-outline";
            default:
                return "help-circle-outline";
            case "game":
                return "bar-chart-outline";
            case "transactions":
                return "swap-horizontal-outline";
            case "portfolio":
                return "briefcase-outline";
        }
    };

    return (
        <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={styles.button}>
            <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
                <Ionicons name={getIconName()} size={routeName === "Home" ? 40 : 30} color={color} />
            </Animated.View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    iconContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
});
