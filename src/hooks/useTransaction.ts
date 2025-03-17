import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../store"
import { Asset, Transaction } from "../types/types"
import { useCallback, useMemo } from "react"
import { addAsset } from "../store/reducers/AssetSlice"
import { setCurrentAccountValue } from "../store/reducers/AccountSlice"
import { updateAsset } from "../store/reducers/AssetSlice"

const useTransaction = (transaction: Transaction) => {
    const assets = useSelector((state: RootState) => state?.assets.assets)
    const accountValue = useSelector((state: RootState) => state?.account?.currentAccountValue)
    const dispatch = useDispatch()

    const handleTransaction = useCallback((transaction: Transaction, assetId: string, percentageAmount: number, month: number, investmentType: string) => {
        const assetDetails = assets.find(asset => asset.assetId === assetId)

        if (assetDetails) {
            // Check if transaction exists for the same period
            const existingTransactionIndex = assetDetails.transactionHistory.findIndex(
                (t) => t.currentPeriod === month
            )

            if (existingTransactionIndex >= 0) {
                // Update existing transaction
                const updatedTransaction: Transaction = {
                    ...assetDetails.transactionHistory[existingTransactionIndex],
                    currentAmount: assetDetails.transactionHistory[existingTransactionIndex].currentAmount + percentageAmount,
                }

                const updatedTransactionHistory = [
                    ...assetDetails.transactionHistory.slice(0, existingTransactionIndex),
                    updatedTransaction,
                    ...assetDetails.transactionHistory.slice(existingTransactionIndex + 1),
                ]

                dispatch(updateAsset({ ...assetDetails, transactionHistory: updatedTransactionHistory }))
            } else {
                // Add new transaction
                const newTransactionHistory = [...assetDetails.transactionHistory, transaction]
                dispatch(updateAsset({ ...assetDetails, transactionHistory: newTransactionHistory }))
            }
        } else {
            // Create new asset with transaction
            const newAsset: Asset = {
                levelId: "1",
                assetId,
                name: "Saving",
                assetType: investmentType as Asset["assetType"],
                amountInvested: percentageAmount,
                balance: percentageAmount,
                totalInterestEarned: 0,
                compoundedValue: percentageAmount,
                currentPeriod: month,
                startDate: String(month),
                status: "Active",
                transactionHistory: [transaction],
            }

            dispatch(addAsset(newAsset))
        }

        // Update account balance
        dispatch(setCurrentAccountValue(accountValue - percentageAmount))
    }, [dispatch, assets, accountValue])

    return handleTransaction

}

export default useTransaction
