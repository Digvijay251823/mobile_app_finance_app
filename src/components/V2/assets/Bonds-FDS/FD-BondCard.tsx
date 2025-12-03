import { StyleSheet, View } from "react-native";
// import { ThemedView } from "../../../ThemedView";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
// import ProgressPie from "./PieProgress";
// import { useDispatch, useSelector } from "react-redux";
// import { useThemeColor } from "../../../../hooks/useThemeColor";
// import { useEffect, useState } from "react";
// import { RootState } from "../../../../store/rootReducer";
// import { setCurrentAccountValue } from "../../../../store/reducers/AccountSlice";
// import { updateAsset } from "../../../../store/reducers/AssetSlice";
// import { UserAssetInterface } from "../../../../types/interfaces";
import { AssetType } from "../../../../store/actions/CompoundThunk";

const FD_Bond = ({ asset }: { asset: AssetType }) => {
    const defaultStyles = useDefaultStyles()
    // const progressBackground = useThemeColor({ dark: "rgb(249 115 22)", light: "rgb(255 247 237)" }, "background")
    // const progressTint = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    // const dispatch = useDispatch()
    // const accountBalance = useSelector((state: RootState) => state?.account?.currentAccountValue)

    return (
        <View style={{ opacity: asset.amountInvested === 0 ? 0.3 : 1 }}>
            {/* <ProgressPie current_period={asset?.currentPeriod} assetType={asset?.assetType} id={asset?.assetId} collectHandler={(id: string) => { dispatch(setCurrentAccountValue(accountBalance + (asset?.balance ?? 0))); dispatch(updateAsset({ assetId: id, balance: 0, amountInvested: 0 })) }} size={80} duration={Number(asset?.period)} name={String(asset?.name)} backgroundColor={progressBackground} progressColor={progressTint} hovered={false} disable={(asset.assetId === `${asset?.assetType}-${asset?.period}`) ? false : true} /> */}
            <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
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
        </View>
    )
}
export default FD_Bond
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
