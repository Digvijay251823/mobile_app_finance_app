import { View, Text, StyleSheet } from "react-native";
import * as  ProgressBar from "react-native-progress";
import { ThemedText } from "../../../components/ThemedText";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";


const totalIncome = 100000; // Monthly income
const expenses = [
    { id: "1", title: "Basic Necessities", amount: 50000, color: "#FF5733", description: ",Electricity Bill, Internet & Basic Phone Plan, Fuel, Home Maintenance, Food & Groceries, Medicines, Doctor Consultations in basic necessities and Movies & OTT Subscriptions (Netflix, Amazon Prime, etc.), Hoteling, concerts, sports events tickets, Travel & vacations, Music/Dance/Art Classes, Gifting etc." },
    { id: "2", title: "Other Expenses", amount: 20000, color: "#F5B041" },
    { id: "3", title: "Available For Investment", amount: 30000, color: "green" },
];

const SpendingScreen = () => {
    const defaultStyles = useDefaultStyles()
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    const gameShadow = useThemeColor({ dark: "#b74015", light: "#fdce9b" }, "background");
    const header = useThemeColor({ dark: "", light: "" }, "text");
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");

    return (
        <View style={styles.container}>
            <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                <Text style={[styles.cardTitle, { color: header }]}>Monthly Expenses</Text>
            </View>
            <View style={{ marginHorizontal: 10 }}>
                {expenses.map((expense) => {
                    const percentage = expense.amount / totalIncome;
                    return (
                        <View key={expense.id} style={[styles.card, { borderLeftColor: expense.color, marginTop: 10, borderWidth: 1, borderColor: borderColor }]}>
                            <ThemedText style={[styles.title, { fontFamily: "FredokaSemiBold" }]}>{expense.title}</ThemedText>
                            <ThemedText style={[styles.amount]}>₹{expense.amount.toLocaleString()}</ThemedText>
                            <ThemedText style={[styles.amount, { fontSize: 15 }]} numberOfLines={3} >{expense?.description}</ThemedText>
                            <ProgressBar.Bar progress={percentage} color={expense.color} style={styles.progressBar} />
                            <ThemedText style={styles.percentage}>{(percentage * 100).toFixed(1)}% of income</ThemedText>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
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
        fontWeight: 600
    },
    iconContainer: {
        alignItems: "center",
        justifyContent: "center",
    },
    divider: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderStyle: "dashed",
        marginBottom: 20,
        paddingBottom: 5,
    },
    heading: {
        fontSize: 19,
        borderBottomColor: "lightgray",
        borderBottomWidth: 1
    },
    card: {
        padding: 5,
        borderRadius: 10,
        borderLeftWidth: 5,
        shadowOpacity: 0.01,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
    },
    amount: {
        fontSize: 16,
        marginVertical: 5,
    },
    progressBar: {
        height: 8,
        borderRadius: 5,
        marginVertical: 5,
    },
    percentage: {
        fontSize: 14,
    },
});

export default SpendingScreen;
