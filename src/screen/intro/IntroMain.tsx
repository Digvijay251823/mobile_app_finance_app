import React, { useEffect, useRef, useState } from "react";
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    Pressable,
    useColorScheme,
} from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Entypo from "react-native-vector-icons/Entypo"; // Make sure to install this
import { introRoutes } from "./index"; // Your intro screens

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ThemedView } from "../../components/ThemedView";
import { useThemeColor } from "../../hooks/useThemeColor";
import { SuccessScreenNavigationProp } from "../../navigation/types";
import { useDispatch } from "react-redux";
import { login } from "../../store/AuthSlice";
import { getData, storeData } from "../../store/storage";
import BasicInfo from "./BasicInfoForm";
import UserService from "../../services/user";

export default function IntroNavigator() {
    const navigation = useNavigation<SuccessScreenNavigationProp>();
    const theme = useColorScheme();
    const [user, setUser] = useState<any>({})
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background");
    const dispatch = useDispatch()
    const formRef = useRef()
    useEffect(() => {
        (async () => {
            const userInfo: any = await getData("user_info")
            setUser(userInfo)
        })()
    }, [])
    // Get initial index from route params if available
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const CurrentScreen = introRoutes[currentIndex]?.component;

    const goToNextScreen = async () => {
        if (currentIndex < introRoutes.length - 1) {  // ✅ Fix boundary check
            setCurrentIndex((prev) => prev + 1);
        } else {
            navigation.reset({
                index: 0,
                routes: [{ name: "MainTabs" }],
            });
        }

    };

    const goToPreviousScreen = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    }

    const storeAndContinue = async (data: any) => {
        console.log(data)
        // await storeData("user_info", JSON.stringify(childData));
        // goToNextScreen();
    };

    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
            {/* Back Button (only visible if not on the first screen) */}
            {currentIndex > 0 && (
                <View pointerEvents="auto">
                    <Pressable
                        style={{ paddingHorizontal: 5, marginTop: 20, marginRight: "auto" }}
                        onPress={() => goToPreviousScreen()}
                    >

                        <Entypo
                            name="arrow-left"
                            size={34}
                            color={theme === "light" ? "rgb(41 37 36)" : "white"}
                        />
                    </Pressable>
                </View>
            )}

            {/* Render the Current Screen */}
            {currentIndex === 0 && <BasicInfo goToNextScreen={goToNextScreen} />}
            {CurrentScreen && currentIndex !== 0 && <CurrentScreen />}

            {/* Continue Button */}
            {currentIndex !== 0 && <TouchableOpacity style={styles.ContinueButton} onPress={goToNextScreen}>
                <Text style={styles.continueText}>
                    {currentIndex < introRoutes.length - 1 ? "Continue" : "Finish"}
                </Text>
            </TouchableOpacity>}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        borderRadius: 40,
    },
    ContinueButton: {
        backgroundColor: "rgb(234 88 12)",
        padding: 15,
        borderRadius: 20,
        elevation: 5,
        alignItems: "center",
        marginTop: 20,
    },
    continueText: {
        fontFamily: "FredokaSemiBold",
        textAlign: "center",
        fontSize: 20,
        color: "white",
    },
});
