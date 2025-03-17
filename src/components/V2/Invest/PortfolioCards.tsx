import { StyleSheet, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import FD_Bond from "../assets/Bonds-FDS/FD-BondCard";
import LiquidArbitrage from "../assets/Liquid/Liquid";
import Savings from "../assets/Saving/Savings";
import { Text } from "react-native";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { Asset, Transaction } from "../../../types/types";

type Props = {
    investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID",
    interestRate: number,
    icon: any,
    title: string,
    buttons?: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]
    id: string;
};


const Card = React.memo(({
    asset,
}: {
    asset: Asset,
}) => {
    const defaultStyles = useDefaultStyles();
    const borderColor = defaultStyles.borderGrayDefaultField.borderBottomColor;
    const gameShadow = useThemeColor({ dark: "#b74015", light: "#fdce9b" }, "background");
    const header = useThemeColor({ dark: "", light: "" }, "text");
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
    return (
        <View>
            <View style={[defaultStyles.defaultBox, { minWidth: 180 }]}>
                <View style={[styles.cardHeader, { backgroundColor: headerBackground }]}>
                    <View style={[styles.shadingEffect, { backgroundColor: gameShadow }]} />
                    <Text style={[styles.cardTitle, { color: header }]}>{asset?.assetType}</Text>
                </View>

                {asset?.assetType === "SAVING" ? (
                    <View style={[styles.infoContainer, { borderBottomColor: borderColor }]}>
                        <Savings asset={asset} />
                    </View>
                ) : asset?.assetType === "FD" ? (
                    <FD_Bond asset={asset} />
                ) : (
                    <LiquidArbitrage asset={asset} />
                )}
            </View>
        </View>
    );
})
export default Card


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

