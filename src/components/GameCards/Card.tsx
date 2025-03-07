import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ThemedText } from "../ThemedText";
import React, { useState } from "react";
import { useThemeColor } from "../../hooks/useThemeColor";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import CustomModal from "../Modal";
import AntDesign from "react-native-vector-icons/AntDesign";

type Props = {
    investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID",
    interestRate: number,
    icon: any,
    title: string,
    buttons: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]
};

export default function Card({
    props,
    balance = 0,
    profit = 0,
    children = 0,
    interestRate = 0,
    netProfit = 0
}: {
    props: Props,
    balance: number,
    profit: number,
    children: React.ReactNode,
    interestRate?: number,
    netProfit?: number
}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const gameShadow = useThemeColor({ dark: "#b74015", light: "#fdce9b" }, "background");
    const header = useThemeColor({ dark: "", light: "" }, "text");
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
    const defaultStyles = useDefaultStyles();
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;

    return (
        <View>
            <View style={[defaultStyles.defaultBox, { minWidth: 180 }]} >
                {/* Card Header */}
                <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                    <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                    <Text style={[styles.cardTitle, { color: header }]}>{props.title}</Text>
                </View>

                {/* Information Section */}
                <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                    <View style={styles.infoItem}>
                        <ThemedText style={styles.label}>Balance:</ThemedText>
                        <ThemedText style={styles.value}>₹ {!isNaN(balance) ? balance > 0 ? Number(balance).toFixed(2) : balance : 0}</ThemedText>
                    </View>
                    <View style={styles.infoItem}>
                        <ThemedText style={styles.label}>Profit:</ThemedText>
                        <ThemedText style={styles.value}>₹ {!isNaN(profit) ? profit > 0 ? Number(profit).toFixed(2) : profit : 0}</ThemedText>
                    </View>
                    <View style={styles.infoItem}>
                        <ThemedText style={styles.label}>Interest Rate:</ThemedText>
                        <ThemedText style={styles.value}>{interestRate}%</ThemedText>
                    </View>
                    <View style={styles.infoItem}>
                        <ThemedText style={styles.label}>Net Profit:</ThemedText>
                        <ThemedText style={styles.value}>₹ {netProfit.toFixed(2)}</ThemedText>
                    </View>
                </View>

                {/* Invest Button */}
                <TouchableOpacity
                    onPress={() => setIsExpanded(true)}
                    style={[defaultStyles.defaultBox, { marginHorizontal: 20, padding: 5 }]}
                >
                    <ThemedText style={{ textAlign: "center" }}>Invest</ThemedText>
                </TouchableOpacity>
            </View>

            {/* Modal with more details */}
            <CustomModal visible={isExpanded} onClose={() => setIsExpanded(false)}>
                <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                    <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                    <Text style={[styles.cardTitle, { color: header }]}>{props.title}</Text>
                </View>
                {children}
            </CustomModal>
        </View>
    );
}

const styles = StyleSheet.create({
    cardHeader: {
        flexDirection: "row",
        padding: 10,
        gap: 10,
        borderTopLeftRadius: 10,
        borderTopEndRadius: 10,
    },
    shadingEffect: {
        position: "absolute",
        top: "25%",
        height: "25%",
        width: "98%",
        left: "3.5%",
        borderRadius: 10,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
    },
    infoContainer: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderStyle: "dashed",
        marginBottom: 20,
        paddingBottom: 5,
    },
    infoItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 5,
    },
    label: {
        fontSize: 14,
        color: "gray",
    },
    value: {
        fontSize: 14,
        fontWeight: "bold",
    }
});
