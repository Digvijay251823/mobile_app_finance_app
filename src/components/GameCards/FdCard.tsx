import { Animated, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import Card from "./Card"
import { useEffect, useRef, useState } from "react";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { ThemedText } from "../ThemedText";
import AntDesign from "react-native-vector-icons/AntDesign"
// import { addAsset, updateAsset } from "../../services/getAssets";
import { addAsset, addTransaction, deleteAsset, updateAsset, updateTransaction } from "../../store/AssetSlice";
import { Asset, Transaction } from "../../types/types";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import ProgressPie from "../PieProgress";
import { useThemeColor } from "../../hooks/useThemeColor";
import { InterestCalculator } from "../../utils/InterestCalculator";
import { calculatePercentage } from "../../utils/PercentCalculator";
import { setCurrentAccountValue } from "../../store/AccountSlice";
import { showToast } from "../../store/ToastSlicer";
import { createSelector } from "@reduxjs/toolkit";
import { RatingBar } from "../Popup";

type Props = {
    id: string,
    investmentType: "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE",
    interestRate: number,
    icon: any,
    available_periods: number,
    periods: number[],
    title: string,
    buttons: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]
}
const selectAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets,
    (_, investmentType) => investmentType,
    (assets: Asset[], investmentType: string) => assets?.filter((item: Asset) => item?.assetType === investmentType)
);
const masterAssetDetails = createSelector(
    (state: RootState) => state.assets?.assets, // First input selector
    (_: RootState, investmentType: string) => investmentType, // Second input selector
    (_: RootState, __: string, assetId: string) => assetId, // Third input selector (fix)
    (assets: Asset[], investmentType: string, assetId: string) =>
        assets?.find((item: Asset) => item?.assetType === investmentType && item?.assetId === assetId)
);

export default function FDCard({ props }: { props: Props }) {
    const defaultStyles = useDefaultStyles();
    const [AmountInvested, setAmountInvested] = useState("")
    const headerBackground = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background");
    const textInputColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const month = useSelector((state: RootState) => state.progress.current_month)
    const progressBackground = useThemeColor({ dark: "rgb(249 115 22)", light: "rgb(255 247 237)" }, "background")
    const progressTint = useThemeColor({ dark: "rgb(154 52 18)", light: "rgb(254 215 170)" }, "background")
    const [selected, setSelected] = useState("")
    const assets = useSelector((state: RootState) => selectAssetDetails(state, props?.investmentType))
    const assetDetails = useSelector((state: RootState) => masterAssetDetails(state, props?.investmentType, props?.id))
    const accountBalance = useSelector((state: RootState) => state?.account?.currentAccountValue)
    const dispatch = useDispatch()

    useEffect(() => {
        if (!assets || assets.length === 0) return;
        assets.map((asset: Asset) => {
            if (!asset.transactionHistory) return asset;
            asset?.transactionHistory?.map((item: Transaction) => {
                const interestCalculator = new InterestCalculator(
                    item?.currentAmount,
                    item?.rate,
                    "STABLE"
                );
                console.log(item)
                const interest = interestCalculator.getCompoundInterest();
                dispatch(updateTransaction({
                    assetId: asset?.assetId,
                    transaction: {
                        ...item,
                        currentAmount: interest,
                        exits: [
                            ...(item?.exits || []),
                            typeof interest === 'number' ? { period: Date.now(), amount: interest } : interest
                        ]
                    }
                }));

                dispatch(updateAsset({
                    assetId: asset?.assetId,
                    compoundedValue: interest,
                    profit: interest,
                    balance: interest,
                }));
            });
        });
    }, [month]);

    async function onSubmit() {
        if (selected === "" || AmountInvested === "") return;
        const percentageAmount = calculatePercentage(30000, Number(AmountInvested));
        if (!accountBalance || accountBalance < percentageAmount) {
            dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
            return;
        }
        const newTransaction: Transaction = {
            assetId: props?.id,
            transactionId: selected,
            amount: percentageAmount,
            profit: 0,
            entry: 0,
            exit: 0,
            rate: props?.interestRate,
            currentAmount: percentageAmount,
            currentPeriod: month, // Ensure this is set correctly (e.g., "January")
            date: String(month),
            type: "deposit",
        };

        const assetlist = assets?.find(item => item?.assetId === selected)
        if (assetlist) { dispatch(showToast({ message: "Already invested in the asset", type: "error" })); return; }
        dispatch(
            addAsset({
                levelId: "1",
                assetId: selected,
                assetType: props?.investmentType,
                amountInvested: percentageAmount,
                currentPeriod: month,
                status: "Active",
                transactionHistory: [newTransaction],
                balance: percentageAmount,
                totalInterestEarned: 0,
                compoundedValue: 0,
            })
        );
        dispatch(
            addAsset({
                levelId: "1",
                assetId: props.id,
                assetType: props?.investmentType,
                amountInvested: percentageAmount,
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



    function handleCollectAmount(id: string) {
        dispatch(deleteAsset(id));
    }



    return (
        <View>
            <Card props={props} balance={Number(assetDetails?.balance)} profit={Number(assetDetails?.balance) - Number(assetDetails?.amountInvested)} interestRate={props?.interestRate}>
                <View style={{ alignItems: "center", paddingVertical: 25, position: "relative" }}><AntDesign name={props.icon} size={120} color={defaultStyles?.borderGrayDefaultField?.borderBottomColor} /></View>
                <View style={{ position: "absolute", top: 100, flexDirection: "row", justifyContent: "space-evenly", width: "100%" }}>
                    {props?.periods?.map((item: number) => <TouchableOpacity onPress={() => {
                        setSelected(`${props?.investmentType}-${item}`)
                    }
                    } key={item} disabled={assets?.length > 0 ? assets?.find((items: Asset) => items.assetId !== `${props.investmentType}-${item}`) ? false : true : false}><ProgressPie assetType={props.investmentType} id={`${props.investmentType}-${item}`} collectHandler={(id: string) => handleCollectAmount(id)} size={80} duration={item} name={`${props?.title}-${item}`} backgroundColor={progressBackground} progressColor={progressTint} hovered={selected === `${props?.investmentType}-${item}`} disable={assets?.find((items: Asset) => items.assetId === `${props.investmentType}-${item}`) ? false : true} /></TouchableOpacity>)}
                </View>
                <View style={{ position: "relative" }}>
                    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 10, paddingHorizontal: 10 }}>
                        <View
                            style={[defaultStyles?.defaultBox, { flex: 1, height: 50, flexDirection: "row", alignItems: "center", }]}
                        >
                            <TextInput
                                style={{ flex: 1, color: textInputColor }}
                                placeholder="percentage of income Ex:20%"
                                value={AmountInvested.toString()}
                                onChangeText={(text: string) => setAmountInvested(text)}
                                placeholderTextColor={defaultStyles?.borderGrayDefaultField?.borderBottomColor}
                                keyboardType="numeric" // Ensures numeric input only
                            />
                            <ThemedText style={{ flexDirection: "row", justifyContent: "center", backgroundColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, height: "100%", borderEndEndRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 10, fontFamily: "FredokaSemiBold" }}>%</ThemedText>
                        </View>
                        <TouchableOpacity onPress={() => onSubmit()} style={[defaultStyles?.defaultBox, { height: 50, width: 80, justifyContent: "center" }]}>
                            <ThemedText style={{ fontSize: 20, fontFamily: "FredokaSemiBold", textAlign: "center" }}>Invest</ThemedText>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={[{ marginTop: 10, backgroundColor: "white", paddingHorizontal: 20, marginHorizontal: 20 }, styles.cardInfo]}>
                    <View>
                        <RatingBar label="Risk" value={1} activeColor="#FF4500" />
                        <RatingBar label="Reward" value={6} activeColor="#FF8C00" />
                        <RatingBar label="Liquidity" value={6} activeColor="#FFD700" />
                    </View>
                    <ThemedText style={{ fontFamily: "FredokaSemiBold", color: "gray" }}>Lock your money for a fixed time and earn more interest! Less flexible, but better returns.</ThemedText>
                </View>
            </Card>
        </View>
    )
}
const styles = StyleSheet.create({
    cardInfo: {
        borderRadius: 20,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    }
})