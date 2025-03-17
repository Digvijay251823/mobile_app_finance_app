import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import Card from "./Card";
import { useEffect, useMemo, useState } from "react";
import { useDefaultStyles } from "../../hooks/useDefaultStyles";
import { ThemedText } from "../ThemedText";
import AntDesign from "react-native-vector-icons/AntDesign"
import { addAsset, addTransaction, addAsset as assetSliceadd, updateAsset, updateAsset as updateAssetSlice, updateTransaction } from "../../store/reducers/AssetSlice";
import { Asset, Transaction } from "../../types/types";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { InterestCalculator } from "../../utils/InterestCalculator";
import { useThemeColor } from "../../hooks/useThemeColor";
import { setCurrentAccountValue } from "../../store/reducers/AccountSlice";
import InputElement from "../InputElement";
import { calculatePercentage } from "../../utils/PercentCalculator";
import { showToast } from "../../store/reducers/ToastSlicer";
import { RatingBar } from "../Popup";
type Props = {
    id: string,
    investmentType: "SAVING",
    interestRate: number,
    icon: any,
    available_periods: number,
    title: string,
    buttons: { label: string, actionType: "BUY" | "SELL", action?: () => void }[]

}

export default function SavingCard({ props }: { props: Props }) {
    const defaultStyles = useDefaultStyles();
    const [amountInvested, setAmountInvested] = useState("")
    const month = useSelector((state: RootState) => state.progress.current_month)
    const assetDetails = useSelector((state: RootState) => state.assets?.assets?.find(item => item?.assetType === props?.investmentType))
    const dispatch = useDispatch()
    const textInputColor = useThemeColor({ dark: "white", light: "black" }, "text")
    const accountBalance = useSelector((state: RootState) => state.account?.currentAccountValue)
    const defaultColor = useDefaultStyles()
    console.log(assetDetails)

    useEffect(() => {
        if (!assetDetails) return; // Ensure assetDetails is not undefined
        let previousAmount = assetDetails.balance; // Default to 0 if undefined
        let totalInterest = 0;
        assetDetails.transactionHistory.map((item: Transaction) => {
            const interestCalculator = new InterestCalculator(
                previousAmount,
                item.rate,
                "STABLE"
            );
            const interest = interestCalculator.getCompoundInterest();
            totalInterest += interest;
            dispatch(updateTransaction({
                assetId: assetDetails?.assetId,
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
                assetId: assetDetails?.assetId,
                compoundedValue: interest,
                profit: interest,
                balance: interest,
            }));
        });
    }, [month]);


    async function onSubmit() {
        const percentageAmount = calculatePercentage(30000, Number(amountInvested));
        if (!accountBalance || accountBalance < percentageAmount) {
            dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
            return;
        }
        const newTransaction: Transaction = {
            assetId: props?.id,
            transactionId: String((assetDetails?.transactionHistory?.length ?? 0) + 1), // Fixed calculation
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

        if (assetDetails?.assetId) {
            const existingTransactionIndex = assetDetails.transactionHistory.find(
                (t: any) => t.currentPeriod === month
            );
            if (existingTransactionIndex) {
                const updatedTransaction: Transaction = { ...existingTransactionIndex, currentAmount: existingTransactionIndex?.currentAmount + percentageAmount }
                dispatch(updateTransaction({ assetId: updatedTransaction.assetId, transaction: updatedTransaction }))
                dispatch(updateAsset({ assetId: assetDetails?.assetId, amountInvested: assetDetails?.amountInvested + percentageAmount, balance: assetDetails?.balance + percentageAmount }))
            } else {
                dispatch(addTransaction({ assetId: assetDetails?.assetId, transaction: newTransaction }))
                dispatch(updateAsset({ assetId: assetDetails?.assetId, amountInvested: assetDetails?.amountInvested + percentageAmount, balance: assetDetails?.balance + percentageAmount }))
            }
            dispatch(showToast({ message: "invested amount", type: "success" }))
            const updatedBalance = accountBalance - percentageAmount
            dispatch(showToast({ message: "invested amount", type: "success" }))
            dispatch(setCurrentAccountValue(updatedBalance))
        } else {
            dispatch(
                addAsset({
                    levelId: "1",
                    assetId: props?.id,
                    assetType: props?.investmentType,
                    amountInvested: percentageAmount,
                    currentPeriod: month,
                    status: "Active",
                    transactionHistory: [newTransaction],
                    balance: percentageAmount, // Initial balance is set to the first deposit
                    totalInterestEarned: 0,
                    compoundedValue: 0,
                })
            );
            const updatedBalance = accountBalance - percentageAmount
            dispatch(showToast({ message: "invested amount", type: "success" }))
            dispatch(setCurrentAccountValue(updatedBalance))
        }
    }


    return (
        <View>
            <Card props={props} balance={Number(assetDetails?.balance)} profit={Number(assetDetails?.balance) - Number(assetDetails?.amountInvested)} interestRate={props?.interestRate}>
                <View style={{ alignItems: "center", paddingVertical: 25 }}><AntDesign name={props.icon} size={120} color={defaultStyles?.borderGrayDefaultField?.borderBottomColor} /></View>
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 10, paddingHorizontal: 10 }}>
                    <View
                        style={[defaultColor?.defaultBox, { flex: 1, height: 50, flexDirection: "row", alignItems: "center", }]}
                    >
                        <TextInput
                            style={{ flex: 1, color: textInputColor }}
                            placeholder="percentage of income Ex:20%"
                            value={amountInvested.toString()}
                            onChangeText={(text: string) => setAmountInvested(text)}
                            placeholderTextColor={defaultColor?.borderGrayDefaultField?.borderBottomColor}
                            keyboardType="numeric" // Ensures numeric input only
                        />
                        <ThemedText style={{ flexDirection: "row", justifyContent: "center", backgroundColor: defaultColor?.borderGrayDefaultField?.borderBottomColor, height: "100%", borderEndEndRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 10, fontFamily: "FredokaSemiBold" }}>%</ThemedText>
                    </View>
                    <TouchableOpacity onPress={() => onSubmit()} style={[defaultColor?.defaultBox, { height: 50, width: 80, justifyContent: "center" }]}>
                        <ThemedText style={{ fontSize: 20, fontFamily: "FredokaSemiBold", textAlign: "center" }}>Invest</ThemedText>
                    </TouchableOpacity>
                </View>
                <View style={[{ marginTop: 10, backgroundColor: "white", paddingHorizontal: 20, marginHorizontal: 20 }, styles.cardInfo]}>
                    <View>
                        <RatingBar label="Risk" value={1} activeColor="#FF4500" />
                        <RatingBar label="Reward" value={1} activeColor="#FF8C00" />
                        <RatingBar label="Liquidity" value={5} activeColor="#FFD700" />
                        <RatingBar label="Tax Efficiency" value={3} activeColor="gray" />
                    </View>
                    <ThemedText style={{ fontFamily: "FredokaSemiBold", color: "gray" }}>Safe & easy! Park your money, earn small interest, and withdraw anytime. Great for emergencies!</ThemedText>
                </View>
            </Card>
        </View>)
}
const styles = StyleSheet.create({
    cardInfo: {
        borderRadius: 20,
        fontWeight: "600",
        fontFamily: "FredokaSemiBold"
    },
})