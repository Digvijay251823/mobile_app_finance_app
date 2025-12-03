import React, { useEffect, useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store/rootReducer";
import { createSelector } from "@reduxjs/toolkit";
import { ThemedText } from "../../ThemedText";
import ProgressPie from "../../PieProgress";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { showToast } from "../../../store/reducers/ToastSlicer";
import { calculatePercentage } from "../../../utils/PercentCalculator";
import { TransactionInterface } from "../../../types/interfaces";
import { AssetType } from "../../../store/actions/CompoundThunk";
import { getData } from "../../../store/storage";


interface InputConfProps {
    id: string;
    assetId: string;
    assetType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID";
    interestRate: number;
    availablePeriods?: number[];
    period: number;
    sequence: number;
    assetName: string;
    onChangeValue: (value: number, assetid: string, asset: AssetType) => void
    totalPercentage: number,
}


const selectFilteredAssets = createSelector(
    (state: RootState) => state.assets.assets, // Ensure this returns Asset[]
    (_: RootState, assetType: string) => assetType,
    (assets, assetType) => assets.filter((asset: AssetType) => asset.assetType === assetType) // Ensure assets have full Asset type
);

export default function InputConf({ id, assetId, assetType, availablePeriods, assetName, onChangeValue, interestRate, period, totalPercentage, sequence }: InputConfProps) {
    const [selectedOption, setSelectedOption] = useState<number | string>(0);
    const [selectedPeriod, setSelectedPeriod] = useState<number | string>(0);
    const [inputValue, setInputValue] = useState("");
    const assets = useSelector((state: RootState) => selectFilteredAssets(state, assetType))
    const progressBackground = useThemeColor({ dark: "rgb(249 115 22)", light: "rgb(255 247 237)" }, "background")
    const progressTint = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const backgroundColor = useThemeColor({ dark: "rgb(41 37 36)", light: "rgb(245 245 244)" }, "background")
    const textColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const accountBalance = useSelector((state: RootState) => state.account.currentAccountValue)
    const month = useSelector((state: RootState) => state.progress.current_month)
    const dispatch = useDispatch()
    const [warning, setWarning] = useState(false)
    useEffect(() => {
        (async () => {
            const assetInput = await getData(assetId ?? selectedOption)
            console.log(assetInput)
            if (assetInput) {
                setInputValue(assetInput)
            }
        })()
    }, [assetId, selectedOption])

    function onInputChange(
        assetId: string,
        AmountInvested: number,
        investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID",
        period: number
    ) {
        const availableAssetId = investmentType === "FD" ? selectedOption : assetId;
        const assetDetails = assets?.find((item) => item.assetId === availableAssetId);
        const transactionHistory = assetDetails?.transactionHistory || [];
        const percentageAmount = calculatePercentage(30000, Number(AmountInvested));
        if (!accountBalance || accountBalance < percentageAmount) {
            dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
            return;
        }

        const existingTransactionIndex = transactionHistory.findIndex(
            (txn) => txn.currentPeriod === month
        );


        let updatedTransactionHistory: any = [...transactionHistory];
        if (existingTransactionIndex !== -1) {
            const existingTransaction = updatedTransactionHistory[existingTransactionIndex];
            updatedTransactionHistory[existingTransactionIndex] = {
                ...existingTransaction,
                amount: existingTransaction.amount + percentageAmount,
                currentAmount: existingTransaction.amount + percentageAmount,
                rate: interestRate,
            };
        } else {
            const newTransaction: Partial<TransactionInterface> = {
                asset: String(availableAssetId),
                id: String(transactionHistory.length + 1),
                amount: percentageAmount,
                profit: 0,
                entry: 0,
                exit: 0,
                rate: interestRate,
                currentAmount: percentageAmount,
                period: month,
                type: "BUY"
            };
            updatedTransactionHistory.push(newTransaction);
        }
        const asset: AssetType = {
            level: assetDetails?.level,
            id: id,
            assetId: String(availableAssetId),
            assetType: investmentType,
            amountInvested: assetDetails ? assetDetails?.amountInvested + percentageAmount : percentageAmount,
            period: Number(selectedPeriod),
            currentPeriod: month,
            entry: assetDetails?.entry ?? 0,
            transactionHistory: updatedTransactionHistory,
            totalInterestEarned: 0,
            compoundedValue: 0,
            startDate: month,
            maturityDate: month + Number(selectedPeriod),
            risk: 0,
            reward: 0,
            liquidity: 0,
            taxation: 0,
            balance: assetDetails ? assetDetails?.balance + percentageAmount : percentageAmount,
            assets: [],
            remainingPeriods: month - period,
            interestRate: 0,
            profit: 0,
            name: "",
            available_periods: [],
            sequence: sequence
        };
        onChangeValue(AmountInvested, assetId, asset);

    }

    return (
        <View style={{ alignItems: "center", width: "100%", justifyContent: "center", padding: 10, marginHorizontal: "auto", backgroundColor: backgroundColor, borderRadius: 20 }}>
            <ThemedText style={{ fontWeight: "bold" }}>{assetName}</ThemedText>
            {assetType === "FD" ? (
                <View style={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <View style={{ flexDirection: "row", gap: 30, borderWidth: warning ? 2 : 0, borderColor: warning ? "red" : "" }}>
                        {availablePeriods?.map((period) => (
                            <TouchableOpacity
                                key={period}
                                onPress={() => { setSelectedOption(`${assetType}-${period}`); setSelectedPeriod(period); setWarning(false) }}
                            >
                                <ProgressPie isShow={false} assetType={assetType} id={`${assetType}-${period}`} collectHandler={(id: string) => console.log(id)} size={80} duration={period} name={`${assetType}-${period}`} backgroundColor={progressBackground} progressColor={progressTint} hovered={selectedOption === `${assetType}-${period}`} disable={true} />
                            </TouchableOpacity>
                        ))}
                    </View>
                    {warning && <ThemedText style={{ color: "red" }}>Select One Of The Above Options</ThemedText>}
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
                            placeholder="% Salary"
                            keyboardType="numeric"
                            placeholderTextColor={"gray"}
                            value={inputValue}
                            onChangeText={(e) => {
                                if (selectedPeriod === 0) {
                                    setWarning(true)
                                    return;
                                }
                                if (Number(e) > totalPercentage + Number(inputValue)) return;
                                setInputValue(e); onInputChange(
                                    `${assetType}-${selectedPeriod}`,
                                    Number(e),
                                    assetType,
                                    period
                                )
                            }}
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
                        placeholder="% Salary"
                        placeholderTextColor={"gray"}
                        keyboardType="numeric"
                        value={inputValue}
                        onChangeText={(e) => {
                            if (Number(e) > totalPercentage + Number(inputValue)) return;

                            setInputValue(e); onInputChange(
                                assetId,
                                Number(e),
                                assetType,
                                Number(selectedPeriod),
                            )
                        }}
                    />
                    <View><ThemedText>%</ThemedText></View>
                </View>
            )}
        </View>
    );
};
