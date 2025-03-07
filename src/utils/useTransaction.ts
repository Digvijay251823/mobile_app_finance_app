import { useSelector } from "react-redux";
import { Transaction } from "../types/types";
import { RootState } from "../store";

export default function useTransaction(transaction: Transaction) {
    const asset = useSelector((state: RootState) => state?.assets.assets.filter(item => item?.assetId === transaction?.assetId))
    const accountValue = useSelector((state: RootState) => state?.account?.currentAccountValue)
    // useTransaction(transaction)
    // setAssetBalance(percentageAmount + AssetBalance);
    // dispatch(setCurrentAccountValue(accountValue - percentageAmount))
    // if (assetDetails?.assetId) {
    //     // Check if a transaction already exists for the same period
    //     const existingTransactionIndex = assetDetails?.transactionHistory?.findIndex(
    //         (t) => t.currentPeriod === month
    //     ) ?? -1;

    //     if (existingTransactionIndex >= 0) {
    //         // Update existing transaction
    //         const updatedTransaction: Transaction = {
    //             ...assetDetails.transactionHistory[existingTransactionIndex],
    //             currentAmount: assetDetails.transactionHistory[existingTransactionIndex].currentAmount + percentageAmount, // Accumulate amount
    //         };

    //         const updatedTransactionHistory = [
    //             ...assetDetails.transactionHistory.slice(0, existingTransactionIndex),
    //             updatedTransaction,
    //             ...assetDetails.transactionHistory.slice(existingTransactionIndex + 1),
    //         ];

    //         // Update Redux store and backend
    //         dispatch(updateAsset({ ...assetDetails, transactionHistory: updatedTransactionHistory }));
    //         updateAsset({ ...assetDetails, transactionHistory: updatedTransactionHistory });

    //     } else {
    //         // No existing transaction, add a new one
    //         const newTransactionHistory = [...(assetDetails?.transactionHistory ?? []), transaction];

    //         dispatch(updateAsset({ ...assetDetails, transactionHistory: newTransactionHistory }));
    //         updateAsset({ ...assetDetails, transactionHistory: newTransactionHistory });
    //     }
    // } else {
    //     // Asset does not exist, create a new asset
    //     dispatch(addAsset({
    //         levelId: "1",
    //         assetId: props?.id ?? "",
    //         name: "Saving",
    //         assetType: props?.investmentType as Asset["assetType"], // Ensures correct type
    //         amountInvested: percentageAmount,
    //         balance: percentageAmount, // Initially balance is same as invested amount
    //         totalInterestEarned: 0, // No interest earned at the start
    //         compoundedValue: percentageAmount, // Initially equal to invested amount
    //         currentPeriod: month,
    //         startDate: String(month),
    //         status: "Active",
    //         transactionHistory: [transaction],
    //     }));

    // }
}