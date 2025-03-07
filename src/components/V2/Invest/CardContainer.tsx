import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Card from "./PortfolioCards";

export default function PortfolioContainer() {
    const assets = useSelector((state: RootState) => state.assets?.assets);

    return (
        <View style={styles.container}>
            {assets?.map((item) => (
                <View key={item?.id} style={styles.cardContainer}>
                    <Card
                        props={{
                            investmentType: item?.assetType,
                            interestRate: Number(item?.interestRate),
                            icon: "bank",
                            title: String(item?.name),
                        }}
                        profit={Number(item?.profit)}
                        balance={item?.balance}
                    />
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between", // Ensures even spacing
        gap: 10,
        alignItems: "center",
        paddingHorizontal: 10,
    },
    cardContainer: {
        width: "48%", // Adjust to fit 2 items per row
        marginBottom: 10, // Adds spacing between rows
    },
});
