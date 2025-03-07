import React, { forwardRef, useImperativeHandle, useState } from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store";
import { createSelector } from "@reduxjs/toolkit";
import { Asset, Transaction } from "../../../types/types";
import { ThemedText } from "../../ThemedText";
import ProgressPie from "../../PieProgress";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { showToast } from "../../../store/ToastSlicer";
import { setCurrentAccountValue } from "../../../store/AccountSlice";
import { addAsset as storeAsset } from "../../../services/getAssets";

import { calculatePercentage } from "../../../utils/PercentCalculator";
import { addAsset } from "../../../store/AssetSlice";

interface InputConfProps {
    assetId: string;
    assetType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID";
    interestRate: number;
    availablePeriods?: number[];
    assetName: string;
    onChangeValue: (value: number, assetid: string) => void
}

// Define the ref type (Expose methods)
export interface InputConfRef {
    handleSubmit: (levelid: string, period: number) => void;
}
const selectFilteredAssets = createSelector(
    (state: RootState) => state.assets.assets, // Ensure this returns Asset[]
    (_: RootState, assetType: string) => assetType,
    (assets, assetType) => assets.filter(asset => asset.assetType === assetType) // Ensure assets have full Asset type
);

const InputConf = forwardRef<InputConfRef, InputConfProps>(({ assetId, assetType, availablePeriods, assetName, onChangeValue }, ref) => {
    const [selectedOption, setSelectedOption] = useState<number>(0);
    const [inputValue, setInputValue] = useState("");
    const assets = useSelector((state: RootState) => selectFilteredAssets(state, assetType))
    const progressBackground = useThemeColor({ dark: "rgb(249 115 22)", light: "rgb(255 247 237)" }, "background")
    const progressTint = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const backgroundColor = useThemeColor({ dark: "rgb(41 37 36)", light: "rgb(245 245 244)" }, "background")
    const textColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const accountBalance = useSelector((state: RootState) => state.account.currentAccountValue)
    const month = useSelector((state: RootState) => state.progress.current_month)
    const dispatch = useDispatch()
    useImperativeHandle(ref, () => ({
        handleSubmit: (levelid: string, period: number) => {
            if (Number(inputValue) <= 0) return;
            const assetDetails = assets?.find((item) => item?.assetId === assetId)
            const transactionCount = assetDetails?.transactionHistory?.length ?? 0;
            const interestRate = assetDetails?.interestRate ?? 0
            onSubmit(Number(inputValue), assetId, String(transactionCount + 1), interestRate, assetType, levelid, Number(period));
        },
    }));

    async function onSubmit(AmountInvested: number, assetId: string, transactionId: string, interestRate: number, investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID", levelid: string, period: number) {
        const percentageAmount = calculatePercentage(30000, Number(AmountInvested));
        if (!accountBalance || accountBalance < percentageAmount) {
            dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
            return;
        }
        const newTransaction: Transaction = {
            assetId: assetId,
            transactionId: transactionId,
            amount: percentageAmount,
            profit: 0,
            entry: 0,
            exit: 0,
            rate: interestRate,
            currentAmount: percentageAmount,
            currentPeriod: month, // Ensure this is set correctly (e.g., "January")
            date: String(month),
            type: "deposit",
        };

        const assetlist = assets?.find(item => item?.assetId === assetId)
        if (assetlist) { dispatch(showToast({ message: "Already invested in the asset", type: "error" })); return; }
        dispatch(
            addAsset({
                levelId: levelid,
                assetId: assetId,
                assetType: investmentType,
                amountInvested: percentageAmount,
                currentPeriod: month,
                period: period,
                status: "Active",
                transactionHistory: [newTransaction],
                balance: percentageAmount,
                totalInterestEarned: 0,
                compoundedValue: 0,
            })
        );
        dispatch(
            addAsset({
                levelId: levelid,
                assetId: assetId,
                assetType: investmentType,
                amountInvested: percentageAmount,
                period: period,
                currentPeriod: month,
                status: "Active",
                transactionHistory: [newTransaction],
                balance: percentageAmount,
                totalInterestEarned: 0,
                compoundedValue: 0,
            })
        );
        const updatedBalance = accountBalance - percentageAmount
        dispatch(showToast({ message: "invested amount", type: "success" }))
        dispatch(setCurrentAccountValue(updatedBalance))
    }

    function handleCollectAmount(id: string): void {
        throw new Error("Function not implemented.");
    }

    return (
        <View style={{ alignItems: "center", width: "100%", justifyContent: "center", padding: 10, marginHorizontal: "auto", backgroundColor: backgroundColor, borderRadius: 20 }}>
            <ThemedText style={{ fontWeight: "bold" }}>{assetName}</ThemedText>
            {availablePeriods && availablePeriods.length > 0 ? (
                <View style={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <View style={{ flexDirection: "row", gap: 30 }}>
                        {availablePeriods?.map((period) => (
                            <TouchableOpacity
                                key={period}
                                onPress={() => setSelectedOption(period)}
                            >
                                <ProgressPie assetType={assetType} id={`${assetType}-${period}`} collectHandler={(id: string) => handleCollectAmount(id)} size={80} duration={period} name={`${assetType}-${period}`} backgroundColor={progressBackground} progressColor={progressTint} hovered={selectedOption === period} disable={assets?.find((items: Asset) => items.assetId === `${assetType}-${period}`) ? false : true} />
                            </TouchableOpacity>
                        ))}
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                        <TextInput
                            style={{
                                borderWidth: 1,
                                borderColor: "gray",
                                padding: 10,
                                borderRadius: 5,
                                marginTop: 5,
                                color: textColor,
                                width: 150
                            }}
                            placeholder="Enter amount"
                            keyboardType="numeric"
                            value={inputValue}
                            onChangeText={(e) => { setInputValue(e); onChangeValue(Number(e), assetId) }}
                        />
                        <View><ThemedText>%</ThemedText></View>
                    </View>
                </View>
            ) : (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                    <TextInput
                        style={{
                            borderWidth: 1,
                            width: 150,
                            borderColor: "gray",
                            padding: 10,
                            borderRadius: 5,
                            marginTop: 5,
                            marginHorizontal: "auto",
                            color: textColor
                        }}
                        placeholder="Enter amount"
                        keyboardType="numeric"
                        value={inputValue}
                        onChangeText={(e) => { setInputValue(e); onChangeValue(Number(e), assetId) }}
                    />
                    <View><ThemedText>%</ThemedText></View>
                </View>
            )}
        </View>
    );
});

export default InputConf;
