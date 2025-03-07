import React from "react";
import { View, Text, StyleSheet, Button, TouchableOpacity } from "react-native";
import LottieView from "lottie-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { MainStackNavigationProp, SuccessScreenRouteProp } from "../../navigation/types";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { ThemedText } from "../../components/ThemedText";

export default function SuccessScreen() {
    const navigation = useNavigation<MainStackNavigationProp>();
    const route: any = useRoute<SuccessScreenRouteProp>();
    const defaultStyles = useDefaultStyles()
    // Get parameters from previous screen
    const { timeTaken, correctAnswers, xpEarned } = route.params || {};

    return (
        <View style={styles.container}>
            <View style={{ flex: 1, justifyContent: "center" }}>
                <LottieView
                    source={require("../../assets/Animations/SalaryCredit.json")}
                    autoPlay
                    loop={false}
                    style={styles.confetti}
                />
                <Text style={styles.header}>🎉 Lesson Completed!</Text>
                <View style={styles.statsContainer}>
                    <View style={styles.statsContainer}>
                        <View style={[styles.statBox, { backgroundColor: "#FFC107" }]}>
                            <Text style={styles.statLabel}>TOTAL XP</Text>
                            <Text style={styles.statValue}>{xpEarned}</Text>
                        </View>
                        <View style={[styles.statBox, { backgroundColor: "#64B5F6" }]}>
                            <Text style={styles.statLabel}>QUICK</Text>
                            <Text style={styles.statValue}>{timeTaken}</Text>
                        </View>
                        <View style={[styles.statBox, { backgroundColor: "#81C784" }]}>
                            <Text style={styles.statLabel}>GREAT</Text>
                            <Text style={styles.statValue}>{correctAnswers}%</Text>
                        </View>
                    </View>

                </View>
            </View>
            <TouchableOpacity onPress={() => {
                navigation.navigate("MainTabs", { screen: "Profile" });

            }} style={[defaultStyles?.defaultBox, { margin: 20, width: "85%", backgroundColor: "#F58024", padding: 10, borderRadius: 15, marginTop: "auto" }]}><ThemedText style={{ fontWeight: "bold", textAlign: "center" }}>Claim</ThemedText></TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F6F6F6",
    },
    informationBox: {

    },
    confetti: {
        position: "absolute",
        top: 0,
        width: "100%",
        height: "100%",
    },
    header: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#F58024",
        marginBottom: 20,
    },
    stat: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 10,
    },
    statsContainer: {
        flexDirection: "row",
        marginTop: 20,
        alignItems: "center",
        justifyContent: "center"
    },
    statBox: {
        width: 80,
        height: 60,
        marginHorizontal: 5,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    statLabel: {
        fontSize: 12,
        color: "#000",
        fontWeight: "bold",
    },
    statValue: {
        fontSize: 18,
        color: "#000",
        fontWeight: "bold",
    },
});
