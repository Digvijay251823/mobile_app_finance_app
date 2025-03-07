import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { getData } from "../store/storage";
import { login } from "../store/AuthSlice";
import { RootState } from "../store";

// Screens
import Login from "../screen/login";
import IntroNavigator from "../screen/intro/IntroMain";
import BottomTabs from "./NavigationTabs";
import GameTabs from "./Game/GameBottomTabs";
import SuccessScreen from "../screen/Success/SuccessScreen";
import GameScreen from "../screen/v2/GameScreen";

const AuthStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator();

const AuthNavigator = () => (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
        <AuthStack.Screen name="login" component={Login} />
        <AuthStack.Screen name="intro" component={IntroNavigator} />
    </AuthStack.Navigator>
);

const MainNavigator = () => (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
        <MainStack.Screen name="MainTabs" component={BottomTabs} />
        <MainStack.Screen name="game" component={GameTabs} />
        <MainStack.Screen name="success" component={SuccessScreen} />
    </MainStack.Navigator>
);

export default function StackNavigator() {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const userData: any = await getData("user_info");
                if (userData) {
                    const parsedUser = typeof userData === "string" ? JSON.parse(userData) : userData;
                    if (parsedUser?.introComplete) {
                        dispatch(login({ user: { id: parsedUser?.data?.user?.id, name: parsedUser?.data?.user?.name, email: parsedUser?.data?.user?.email }, token: parsedUser?.idToken }));
                    }
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    if (loading) return null; // Prevent rendering while checking authentication
    return (
        <MainStack.Navigator screenOptions={{ headerShown: false }}>
            {!isAuthenticated &&
                <>
                    <AuthStack.Screen name="login" component={Login} />
                    <AuthStack.Screen name="intro" component={IntroNavigator} />
                </>}
            <MainStack.Screen name="MainTabs" component={BottomTabs} />
            <MainStack.Screen name="game" component={GameScreen} />
            <MainStack.Screen name="success" component={SuccessScreen} />
        </MainStack.Navigator>
    )
}
