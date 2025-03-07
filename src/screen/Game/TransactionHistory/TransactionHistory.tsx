import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { ThemedView } from "../../../components/ThemedView";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { RootState } from "../../../store";
import { useSelector } from "react-redux";
import { ThemedText } from "../../../components/ThemedText";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { Transaction } from "../../../types/types";

const PortfolioScreen = () => {
    const defaultStyles = useDefaultStyles()
    const [transactionHistory, setTransactionHistory] = useState<Transaction[]>([])
    const assets = useSelector((state: RootState) => state?.assets?.assets)
    const backgroundColor = useThemeColor({ dark: "rgb(67 20 7)", light: "rgb(254 215 170)" }, "background")
    useEffect(() => {
        if (!assets || assets.length === 0) return; // Prevents unnecessary execution
        setTransactionHistory((prev) => [
            ...prev,
            ...assets.flatMap((item) => item?.transactionHistory || []),
        ]);
    }, [assets]);

    return (
        <ThemedView style={styles.container}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, paddingVertical: 5, }}>
                <ThemedText style={[styles.headerTitle, { textAlign: "center" }]}>Transaction History </ThemedText>
            </View>
            <View style={styles.TableContainer}>
                {/* Header Row */}
                <View style={[styles.headerRow, { backgroundColor, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor }]}>
                    <ThemedText style={styles.headerText}>Asset Name</ThemedText>
                    <ThemedText style={styles.headerText}>Balance</ThemedText>
                    <ThemedText style={styles.headerText}>Profit/Loss</ThemedText>
                </View>

                {/* Asset Data */}
                {assets?.length > 0 ? <FlatList
                    data={transactionHistory}
                    keyExtractor={(item) => item.assetId + item?.transactionId}
                    renderItem={({ item }) => (
                        <View style={[styles.row, { borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor }]}>
                            <ThemedText style={styles.cell}>{item.entry}</ThemedText>
                            <ThemedText style={styles.cell}>{item?.amount}</ThemedText>
                            <ThemedText style={[styles.cell, item.profit ? styles.loss : styles.profit]}>
                                {item.profit}
                            </ThemedText>
                        </View>
                    )}
                /> : <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}><ThemedText style={{ color: "gray" }}>No Asset Found</ThemedText></View>}
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 20
    },
    TableContainer: {
        flex: 1,

    },
    title: {
        fontSize: 22
    },
    portfolioItem: {
        padding: 10,
        marginVertical: 5,
        borderRadius: 5
    },
    text: {
        fontSize: 18
    },
    headerTitle: {
        fontSize: 16,
        color: "gray",
        fontWeight: "bold",
    },
    headerRow: {
        flexDirection: "row",
        paddingVertical: 10,
        borderBottomWidth: 1,
    },
    headerText: {
        flex: 1,
        fontWeight: "bold",
        textAlign: "center",
    },
    row: {
        flexDirection: "row",
        paddingVertical: 10,
        borderBottomWidth: 1,
    },
    cell: {
        flex: 1,
        textAlign: "center",
    },
    profit: {
        color: "green",
    },
    loss: {
        color: "red",
    }
});

export default PortfolioScreen;
