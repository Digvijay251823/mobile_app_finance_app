import React, { useState } from "react";
import { View, Text, StyleSheet, Button, TouchableOpacity } from "react-native";
import LottieView from "lottie-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { MainStackNavigationProp, SuccessScreenRouteProp } from "../../navigation/types";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { ThemedText } from "../../components/ThemedText";
import { ThemedView } from "../../components/ThemedView";
import DuolingoTable from "./ProgressTable";

export default function SuccessScreen() {

    const route: any = useRoute<SuccessScreenRouteProp>();
    const [currentPage, setCurrentPage] = useState(1)
    const defaultStyles = useDefaultStyles()
    const { timeTaken, correctAnswers, xpEarned } = route.params || {};

    return (
        <ThemedView style={styles.container}>
            {currentPage === 1 ?
                <><View style={{ flex: 1, justifyContent: "center" }}>
                    <LottieView
                        source={require("../../assets/Animations/SalaryCredit.json")}
                        autoPlay
                        loop={false}
                        style={styles.confetti}
                    />
                    <View >
                        <Text style={[styles.header, { textAlign: "center" }]}>Congratulations!!!
                        </Text>
                        <Text style={[styles.header, { fontSize: 15, textAlign: "center" }]}>You have achieved/secured emergency fund goal.</Text>
                    </View>
                    <View style={[defaultStyles?.defaultBox, { margin: 20 }]}>
                        <Text style={[styles.header, { fontSize: 20, textAlign: "center", color: "gray", backgroundColor: defaultStyles?.defaultBox?.backgroundColor }]}>{"A financial cushion set aside to cover unexpected expenses. Covering 6 months of living expenses, it ensures financial stability and prevents reliance on debt."}</Text>
                    </View>
                    <Text style={[styles.header, { fontSize: 20, textAlign: "center" }]}>{"Next slide has smart tip from wise investor…"}</Text>
                </View>
                    <TouchableOpacity onPress={() => {
                        setCurrentPage((prev) => prev + 1)

                    }} style={[defaultStyles?.defaultBox, { margin: 20, width: "85%", backgroundColor: "#F58024", padding: 10, borderRadius: 15, marginTop: "auto" }]}><ThemedText style={{ fontWeight: "bold", textAlign: "center" }}>Next</ThemedText></TouchableOpacity>
                </>
                : <>
                    <DuolingoTable />
                </>}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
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
