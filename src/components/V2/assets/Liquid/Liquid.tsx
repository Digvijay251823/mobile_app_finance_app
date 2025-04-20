import { StyleSheet, View } from "react-native";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
import NavCurrentValue from "./NavCurrentValue";
import { AssetType } from "../../../../store/actions/CompoundThunk";

const LiquidArbitrage = ({
    asset,
}: {
    asset: AssetType;
}) => {
    const defaultStyles = useDefaultStyles();
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;

    return (
        <View>
            <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                <NavCurrentValue asset={asset} />
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>invested:</ThemedText>
                    <ThemedText style={styles.value}>₹ {asset?.amountInvested ? asset.amountInvested > 0 ? Number(asset.amountInvested).toFixed(0) : asset.amountInvested : 0}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>balance:</ThemedText>
                    <ThemedText style={styles.value}>₹ {Number(asset.balance).toFixed(0)}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Net Profit:</ThemedText>
                    <ThemedText style={styles.value}>₹ {Number(asset.totalInterestEarned).toFixed(0)}</ThemedText>
                </View>
            </View>
        </View>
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
