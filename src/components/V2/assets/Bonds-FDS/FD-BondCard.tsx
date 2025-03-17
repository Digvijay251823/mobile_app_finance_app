import { StyleSheet, View } from "react-native";
import { ThemedView } from "../../../ThemedView";
import { useDefaultStyles } from "../../../../hooks/useDefaultStyles";
import { ThemedText } from "../../../ThemedText";
import ProgressPie from "./PieProgress";
import { useDispatch, useSelector } from "react-redux";
import { useThemeColor } from "../../../../hooks/useThemeColor";
import { useEffect, useState } from "react";
import { RootState } from "../../../../store/rootReducer";
import { setCurrentAccountValue } from "../../../../store/reducers/AccountSlice";
import { Asset } from "../../../../types/types";
import { getAsset } from "../../../../services/getAssets";

const FD_Bond = ({ asset }: { asset: Asset }) => {
    console.log(asset)
    const defaultStyles = useDefaultStyles()
    const progressBackground = useThemeColor({ dark: "rgb(249 115 22)", light: "rgb(255 247 237)" }, "background")
    const progressTint = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    const dispatch = useDispatch()
    const accountBalance = useSelector((state: RootState) => state?.account?.currentAccountValue)
    return (
        <ThemedView>
            <ProgressPie assetType={asset?.assetType} id={asset?.assetId} collectHandler={(id: string) => dispatch(setCurrentAccountValue(accountBalance + asset?.amountInvested))} size={80} duration={Number(asset?.period)} name={String(asset?.name)} backgroundColor={progressBackground} progressColor={progressTint} hovered={false} disable={(asset.assetId === `${asset?.assetType}-${asset?.period}`) ? false : true} />
            <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>invested:</ThemedText>
                    <ThemedText style={styles.value}>₹ {!isNaN(asset.amountInvested) ? asset.amountInvested > 0 ? Number(asset.amountInvested).toFixed(0) : asset.amountInvested : 0}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>balance:</ThemedText>
                    <ThemedText style={styles.value}>₹ {asset?.balance ? asset.balance > 0 ? Number(asset.balance).toFixed(0) : asset.balance : 0}</ThemedText>
                </View>
                <View style={styles.infoItem}>
                    <ThemedText style={styles.label}>Net Profit:</ThemedText>
                    <ThemedText style={styles.value}>₹ {asset.balance && asset.amountInvested < asset.balance ? (asset.balance - asset.amountInvested).toFixed(0) : 0}</ThemedText>
                </View>
            </View>
        </ThemedView>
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
