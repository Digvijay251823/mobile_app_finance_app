import { TouchableOpacity, View, TextInput } from "react-native";
import { useDefaultStyles } from "../../../hooks/useDefaultStyles";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { useState } from "react";
import { ThemedText } from "../../ThemedText";
import { Transaction } from "../../../types/types";
import { calculatePercentage } from "../../../utils/PercentCalculator";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../../../store/ToastSlicer";
import { RootState } from "../../../store";
import { setCurrentAccountValue } from "../../../store/AccountSlice";
import { addAsset } from "../../../store/AssetSlice";

export default function InputElement({ transaction, assetId, interestRate, assetType }: { transaction?: Transaction, assetId: string, interestRate: number, assetType: any }) {
    const defaultStyles = useDefaultStyles();
    const textInputColor = useThemeColor({ dark: "white", light: "black" }, "text");
    const [AssetBalance, setAssetBalance] = useState(0);
    const assets = useSelector((state: RootState) => state?.assets?.assets);
    const accountBalance = useSelector((state: RootState) => state?.account?.currentAccountValue);
    const month = useSelector((state: RootState) => state?.progress?.current_month);
    const dispatch = useDispatch();  // ✅ Moved useDispatch() outside onSubmit

    function onSubmit(transactions: { amountInvested: number; selectedAssetId: string }[]) {
        if (transactions.length === 0) return;

        let totalInvestment = 0;
        const newTransactions: Transaction[] = [];

        for (const { amountInvested, selectedAssetId } of transactions) {
            if (!amountInvested || !selectedAssetId) continue;

            totalInvestment += amountInvested; // ✅ Fixed: `percentageAmount` was missing

            // Check if balance is sufficient for each transaction
            if (!accountBalance || accountBalance < totalInvestment) {
                dispatch(showToast({ message: "Insufficient balance!", type: "error" }));
                return;
            }

            // Check if already invested
            const assetExists = assets?.find(item => item?.assetId === selectedAssetId);
            if (assetExists) {
                dispatch(showToast({ message: `Already invested in asset ${selectedAssetId}`, type: "error" }));
                return;
            }

            // Create transaction object
            const newTransaction: Transaction = {
                assetId: selectedAssetId,
                transactionId: selectedAssetId,
                amount: amountInvested,
                profit: 0,
                entry: amountInvested,
                exit: 0,
                rate: interestRate,
                currentAmount: amountInvested,
                currentPeriod: month,
                date: String(month),
                type: "deposit",
            };

            newTransactions.push(newTransaction);

            // Add asset investment
            dispatch(
                addAsset({
                    levelId: "1",
                    assetId: selectedAssetId,
                    assetType: assetType,
                    amountInvested: amountInvested,
                    currentPeriod: month,
                    status: "Active",
                    transactionHistory: [newTransaction],
                    balance: amountInvested,
                    totalInterestEarned: 0,
                    compoundedValue: 0,
                    period: 12,
                    advantage: "",
                    disadvantage: ""
                })
            );
        }

        // Update account balance after all transactions
        const updatedBalance = accountBalance - totalInvestment;
        dispatch(setCurrentAccountValue(updatedBalance));
        dispatch(showToast({ message: "Invested successfully!", type: "success" }));
    }

    return (
        <View style={{ position: "relative" }}>
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 10, paddingHorizontal: 10 }}>
                <View
                    style={[defaultStyles?.defaultBox, { flex: 1, height: 50, flexDirection: "row", alignItems: "center" }]}
                >
                    <TextInput
                        style={{ flex: 1, color: textInputColor }}
                        placeholder="percentage of income Ex:20%"
                        value={AssetBalance.toString()}
                        onChangeText={(text: string) => setAssetBalance(Number(text))}
                        placeholderTextColor={defaultStyles?.borderGrayDefaultField?.borderBottomColor}
                        keyboardType="numeric" // Ensures numeric input only
                    />
                    <ThemedText style={{ flexDirection: "row", justifyContent: "center", backgroundColor: defaultStyles?.borderGrayDefaultField?.borderBottomColor, height: "100%", borderEndEndRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 10, fontFamily: "FredokaSemiBold" }}>%</ThemedText>
                </View>
                <TouchableOpacity onPress={() => {
                    const percentageAmount = calculatePercentage(30000, AssetBalance);

                    if (!percentageAmount) {
                        dispatch(showToast({ message: "Please enter a valid amount!", type: "error" }));
                        return;
                    }

                    onSubmit([{ amountInvested: percentageAmount, selectedAssetId: assetId }]);  // ✅ Fixed incorrect argument
                }} style={[defaultStyles?.defaultBox, { height: 50, width: 80, justifyContent: "center" }]}>
                    <ThemedText style={{ fontSize: 20, fontFamily: "FredokaSemiBold", textAlign: "center" }}>Invest</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    );
}
