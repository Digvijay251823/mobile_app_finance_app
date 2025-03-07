import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign"
import { ThemedView } from "./ThemedView";
import { useDefaultStyles } from "../hooks/useDefaultStyles";
import { ThemedText } from "./ThemedText";

type StockCardProps = {
    title: string;
    risk: number;
    reward: number;
    liquidity: number;
    advantages: string[];
    disadvantages: string[];
};

export const RatingBar = ({ label, value, activeColor }: { label: string; value: number; activeColor: string }) => {
    const totalBoxes = 6;
    return (
        <View style={styles.row}>
            <Text style={[styles.label, { color: activeColor }]}>{label}</Text>
            <View style={styles.boxContainer}>
                {[...Array(totalBoxes)].map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.box,
                            { backgroundColor: index < value ? activeColor : "#EEE" },
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

export const InfoCard = ({ title, risk, reward, liquidity, advantages, disadvantages }: StockCardProps) => {
    return (
        <View style={styles.overlay}>
            <View style={styles.card}>
                <Text style={styles.title}>{title}</Text>

                {/* Risk, Reward, Liquidity Bars */}
                <RatingBar label="Risk" value={risk} activeColor="#FF4500" />
                <RatingBar label="Reward" value={reward} activeColor="#FF8C00" />
                <RatingBar label="Liquidity" value={liquidity} activeColor="#FFD700" />

                {/* Advantages Section */}
                <Text style={styles.sectionTitle}>Advantages:</Text>
                {advantages.map((adv, index) => (
                    <Text key={index} style={styles.advantage}>• {adv}</Text>
                ))}

                {/* Disadvantages Section */}
                <Text style={styles.sectionTitle}>Disadvantages:</Text>
                {disadvantages.map((dis, index) => (
                    <Text key={index} style={styles.disadvantage}>• {dis}</Text>
                ))}
            </View>
        </View>
    )

}

const StockCardModal = ({ children, currentIndex, handlePrev, handleNext, totalScreens, forceClose = true }: { children: React.ReactNode, currentIndex: number, handlePrev: () => void, handleNext: () => void, totalScreens: number, forceClose?: boolean }) => {
    const [modalVisible, setModalVisible] = useState(forceClose);
    const defaultColors = useDefaultStyles()
    return (
        <Modal transparent={true} visible={modalVisible} animationType="fade" >
            <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
                <ThemedView style={{ height: "80%", width: "90%", alignItems: "center", justifyContent: "center", padding: 20, borderRadius: 20, borderWidth: 1, borderColor: defaultColors?.borderGrayDefaultField?.borderBottomColor }}>
                    {children}
                    <ThemedView style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.navButton, currentIndex === 0 && styles.disabledButton]}
                            onPress={handlePrev}
                            disabled={currentIndex === 0}
                        >
                            <AntDesign name="arrowleft" size={24} color="black" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.navButton, currentIndex === totalScreens - 1 && styles.disabledButton]}
                            onPress={currentIndex === totalScreens - 1 ? () => setModalVisible(false) : () => handleNext()}
                        >
                            {currentIndex === totalScreens - 1 ? <ThemedText>close</ThemedText> : <AntDesign name="arrowright" size={24} color="black" />}
                        </TouchableOpacity>
                    </ThemedView>
                </ThemedView>
            </View>
        </Modal>
        // </View>
    );
};

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 10,
    },
    navButton: {
        backgroundColor: "orange",
        padding: 10,
        borderRadius: 8,
        marginHorizontal: 5,
    },
    disabledButton: {
        backgroundColor: "#B0BEC5",
    },
    screen: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F0F0F0",
    },
    openButton: {
        backgroundColor: "#4CAF50",
        padding: 12,
        borderRadius: 10,
    },
    buttonText: {
        color: "#FFF",
        fontWeight: "bold",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        backgroundColor: "#FFF",
        width: 300,
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
        elevation: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 15,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 5,
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        width: 80,
    },
    boxContainer: {
        flexDirection: "row",
    },
    box: {
        width: 20,
        height: 20,
        marginHorizontal: 2,
        borderRadius: 3,
    },
    advantage: {
        fontSize: 14,
        color: "#333",
        marginTop: 10,
    },
    disadvantage: {
        fontSize: 14,
        color: "#D32F2F",
        marginTop: 5,
    },
    bold: {
        fontWeight: "bold",
    },
    closeButton: {
        marginTop: 15,
        backgroundColor: "#D32F2F",
        padding: 10,
        borderRadius: 8,
    },
});

export default StockCardModal;
