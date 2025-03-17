import { StyleSheet, View } from "react-native";
import { ThemedView } from "../../../ThemedView";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
import { Asset, } from "../../../../types/types";
import NavCurrentValue from "./NavCurrentValue";
import { useSelector } from "react-redux";
import { RootState } from "../../../../store/rootReducer";

const LiquidArbitrage = ({
    asset,
}: {
    asset: Asset;
}) => {
    const defaultStyles = useDefaultStyles();
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    return (
        <ThemedView>
            <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                <NavCurrentValue asset={asset} />
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Invested:</ThemedText>
                    <ThemedText style={styles.value}>
                        ₹{" "}
                        {asset?.amountInvested && !isNaN(asset?.amountInvested)
                            ? asset?.amountInvested > 0
                                ? Number(asset?.amountInvested).toFixed(0)
                                : asset?.amountInvested
                            : 0}
                    </ThemedText>
                </View>

                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Balance:</ThemedText>
                    <ThemedText style={styles.value}>
                        ₹{" "}
                        {asset?.balance
                            ? asset?.balance > 0
                                ? Number(asset?.balance).toFixed(0)
                                : asset?.balance
                            : 0}
                    </ThemedText>
                </View>

                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Net Profit:</ThemedText>
                    <ThemedText style={styles.value}>
                        ₹{" "}
                        {asset?.balance && asset?.amountInvested < asset?.balance
                            ? (asset?.balance - asset?.amountInvested).toFixed(0)
                            : 0}
                    </ThemedText>
                </View>
            </View>
        </ThemedView>
    );
};

export default LiquidArbitrage;

const styles = StyleSheet.create({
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
    },
});
