import React, { useEffect, useRef, useState } from "react";
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    Pressable,
    useColorScheme,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Entypo from "react-native-vector-icons/Entypo"; // Make sure to install this
import { introRoutes } from "./index"; // Your intro screens
import { ThemedView } from "../../components/ThemedView";
import { useThemeColor } from "../../hooks/useThemeColor";
import { SuccessScreenNavigationProp } from "../../navigation/types";
import BasicInfo from "./BasicInfoForm";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as keychain from "react-native-keychain"
import { showToast } from "../../store/reducers/ToastSlicer";
import { useDispatch } from "react-redux";
import { getData } from "../../store/storage";
import { login } from "../../store/reducers/AuthSlice";

export default function IntroNavigator() {
    const navigation = useNavigation<SuccessScreenNavigationProp>();
    const theme = useColorScheme();
    const background = useThemeColor({ dark: "rgb(38 38 38)", light: "white" }, "background");
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const CurrentScreen = introRoutes[currentIndex]?.component;
    const dispatch = useDispatch()

    const goToNextScreen = async () => {
        if (currentIndex < introRoutes.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            try {
                const userInfo: any = await getData("user_info");
                const updatedUser = { ...userInfo, introComplete: true };
                await AsyncStorage.setItem("user_info", JSON.stringify(updatedUser));
                await AsyncStorage.setItem("introComplete", "true");
                await keychain.setGenericPassword("userToken", JSON.stringify({ token: userInfo?.id_token, name: `${userInfo?.firstName} ${userInfo?.lastName}`, id: userInfo?.id }));
                dispatch(login({ token: updatedUser?.token, user: updatedUser }))
                navigation.reset({
                    index: 0,
                    routes: [{ name: "MainTabs" }],
                });
            } catch (error) {
                dispatch(showToast({ message: "Error completing intro", type: "error" }));
            }
        }
    };


    const goToPreviousScreen = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    }
    return (
        <ThemedView style={[styles.container, { backgroundColor: background }]}>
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
