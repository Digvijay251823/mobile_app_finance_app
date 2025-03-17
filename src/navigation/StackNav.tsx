import { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screen/login";
import IntroNavigator from "../screen/intro/IntroMain";
import BottomTabs from "./NavigationTabs";
import SuccessScreen from "../screen/Success/SuccessScreen";
import GameScreen from "../screen/v2/GameScreen";
import * as Keychain from "react-native-keychain"
import Loading from "../screen/Loading";
import { ThemedView } from "../components/ThemedView";

const AuthStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator();
export const getToken = async () => {
    const creds = await Keychain.getGenericPassword();
    return creds ? creds.password : null;
};
export default function StackNavigator() {
    const [isAuthenticateted, setIsAuthenticateted] = useState(false)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = await getToken()
                if (token) {
                    setIsAuthenticateted(true)
                    setLoading(false)
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [getToken]);

    if (loading) return;
    return (
        <MainStack.Navigator screenOptions={{ headerShown: false }}>
            {!isAuthenticateted &&
                <>
                    <AuthStack.Screen name="login" component={Login} />
                    <AuthStack.Screen name="intro" component={IntroNavigator} />
                </>
            }
            <MainStack.Screen name="MainTabs" component={BottomTabs} />
            <MainStack.Screen name="game" component={GameScreen} />
            <MainStack.Screen name="success" component={SuccessScreen} />
        </MainStack.Navigator>
    )
}
