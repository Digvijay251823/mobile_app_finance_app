import { View, StyleSheet, ScrollView } from "react-native";
import Card from "./PortfolioCards";
import { ThemedText } from "../../ThemedText";
import { AssetType } from "../../../store/actions/CompoundThunk";

const PortfolioContainer = ({
    masterLevel,
}: {
    masterLevel: AssetType[]
}) => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            {masterLevel?.length ? (
                masterLevel.map((item) => (
                    <View key={item?.assetId} style={styles.cardContainer}>
                        <Card
                            asset={item}
                        />
                    </View>
                ))
            ) : (
                <View style={{ padding: 20, flex: 1, alignItems: "center", justifyContent: "center", height: "100%" }}>
                    <ThemedText style={{ color: "gray", fontWeight: "bold" }}>No assets found</ThemedText>
                </View>
            )}
        </ScrollView>
    );
}

export default PortfolioContainer

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 10,
        alignItems: "center",
        paddingHorizontal: 10,
    },
    cardContainer: {
        width: "48%", // Adjust to fit 2 items per row
        marginBottom: 10, // Adds spacing between rows
        minHeight: 100, // Ensures cards have a minimum height
    },
});
