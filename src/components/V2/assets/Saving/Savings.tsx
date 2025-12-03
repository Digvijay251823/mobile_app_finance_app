import { StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";
import { Asset } from "../../../../types/types";
import { RootState } from "../../../../store/rootReducer"
import { ThemedText } from "../../../ThemedText";
import { createSelector } from "@reduxjs/toolkit";
import { UserAssetInterface } from "../../../../types/interfaces";
import { AssetType } from "../../../../store/actions/CompoundThunk";

const masterAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets, // First input selector
    (_: RootState, investmentType: string) => investmentType, // Second input selector
    (_: RootState, __: string, assetId: string) => assetId, // Third input selector (fix)
    (assets: AssetType[], investmentType: string, assetId: string) =>
        assets?.find((item: AssetType) => item?.assetType === investmentType && item?.assetId === assetId)
);
const Savings = ({ asset }: { asset: AssetType }) => {
    return (
        <View>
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
                <ThemedText style={styles.value}>₹ {Number(asset.balance) > 0 ? Number(Number(asset.balance) - Number(asset.amountInvested)).toFixed(0) : 0}</ThemedText>
            </View>
        </View>
    )
}
export default Savings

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
