import { View } from "react-native";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { ThemedText } from "../../ThemedText";
import { ThemedView } from "../../ThemedView";

export default function SpendDetails() {
    const styles = useDefaultStyles()
    return (
        <ThemedView style={{ height: "100%", width: "90%" }}>
            <ThemedText style={{ textAlign: "center", fontWeight: "bold", fontSize: 30 }}>Spent Details</ThemedText>
            <View style={{ gap: 20, paddingTop: 30 }}>
                <View style={[styles?.defaultBox, { backgroundColor: "transparent", padding: 10 }]}>
                    <ThemedText style={{ fontWeight: "bold" }}>Basic Nassaccities</ThemedText>
                    <ThemedText style={{ color: "gray" }} numberOfLines={2}>Electricity Bill, Internet & Basic Phone Plan, Fuel, Home Maintenance, Food & Groceries, Medicines, Doctor Consultations </ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income=30000</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income  = 50%</ThemedText>
                </View>
                <View style={[styles?.defaultBox, { backgroundColor: "transparent", padding: 10 }]}>
                    <ThemedText style={{ fontWeight: "bold" }}>Other Expenses</ThemedText>
                    <ThemedText style={{ color: "gray" }} numberOfLines={2}>and Movies & OTT Subscriptions (Netflix, Amazon Prime, etc.), Hoteling, concerts, sports events tickets, Travel & vacations, Music/Dance/Art Classes, Gifting etc. in other expenses</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income=20000</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income  = 20%</ThemedText>
                </View>
                <View style={[styles?.defaultBox, { backgroundColor: "transparent", padding: 10 }]}>
                    <ThemedText style={{ fontWeight: "bold" }}>Available To Invest</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Now as all the money is destributed we left with some money to invest</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income=30000</ThemedText>
                    <ThemedText style={{ color: "gray" }}>Income  = 50%</ThemedText>
                </View>
            </View>
        </ThemedView>
    )
}