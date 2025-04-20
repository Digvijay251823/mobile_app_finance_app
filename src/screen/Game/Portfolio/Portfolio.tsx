import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { ThemedView } from "../../../components/ThemedView";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { RootState } from "../../../store";
import { useSelector } from "react-redux";
import { ThemedText } from "../../../components/ThemedText";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { useUser } from "../../../hooks/useUser";

const portfolio = [
    { id: "1", stock: "AAPL", shares: 10, value: "$1500" },
    { id: "2", stock: "TSLA", shares: 5, value: "$1200" },
    { id: "3", stock: "GOOGL", shares: 8, value: "$1800" },
];

const PortfolioScreen = () => {
    const defaultStyles = useDefaultStyles()
    const assets = useSelector((state: RootState) => state?.assets?.assets)
    const backgroundColor = useThemeColor({ dark: "rgb(67 20 7)", light: "rgb(254 215 170)" }, "background")
    return (
        <ThemedView style={styles.container}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, paddingVertical: 5, }}>
                <ThemedText style={[styles.headerTitle, { textAlign: "center" }]}>Portfolio</ThemedText>
            </View>
            <View style={styles.TableContainer}>
                <View style={[styles.headerRow, { backgroundColor, borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor }]}>
                    <ThemedText style={styles.headerText}>Asset Name</ThemedText>
                    <ThemedText style={styles.headerText}>Balance</ThemedText>
                    <ThemedText style={styles.headerText}>Profit/Loss</ThemedText>
                </View>

                {/* Asset Data */}
                {assets?.length > 0 ? <FlatList
                    data={assets}
                    keyExtractor={(item) => item.assetId}
                    renderItem={({ item }) => (
                        <View style={[styles.row, { borderBottomColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor }]}>
                            <ThemedText style={styles.cell}>{item.name}</ThemedText>
                            <ThemedText style={styles.cell}>{item.balance}</ThemedText>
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
