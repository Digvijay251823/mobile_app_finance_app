import { createListenerMiddleware } from "@reduxjs/toolkit";
import { updateTransaction, updateAsset, addTransaction } from "../reducers/AssetSlice";
import { incrementPeriod } from "../reducers/PeriodSlice"; // ✅ Import incrementPeriod
import { InterestCalculator } from "../../utils/InterestCalculator";
import { Asset, Transaction } from "../../types/types";
import { RootState } from "../rootReducer";
import { UserAssetInterface } from "../../types/interfaces";

export const compoundingMiddleware = createListenerMiddleware();

compoundingMiddleware.startListening({
    actionCreator: incrementPeriod,
    effect: async (action, { getState, dispatch }) => {
        const state = getState() as RootState;
        const assets = state.assets.assets as UserAssetInterface[];
        const nav = state.navAssetReducer
        assets.forEach((asset: UserAssetInterface) => {
            console.log(`Transaction : ${asset.transactionHistory}`)
            if (!asset.transactionHistory) return;
            asset.transactionHistory.forEach((item) => {
                const navData = nav[asset.assetId];
                const currentNAV = navData?.currentNAV ?? 0;
                const previousNAV = navData?.previousNAV ?? 0;
                let entryPrice = item.entry || previousNAV;
                let exitPrice = item.exit || currentNAV;

                if (["FD", "BOND", "SAVING"].includes(asset.assetType)) {
                    const interestCalculator = new InterestCalculator(
                        item.currentAmount,
                        item.rate,
                        "STABLE"
                    );
                    const interest = interestCalculator.getCompoundInterest();
                    const profit = interest - (asset.amountInvested ?? 0);
                    dispatch(updateTransaction({
                        assetId: asset.assetId,
                        transaction: {
                            ...item,
                            entry: entryPrice,
                            exit: exitPrice,
                            currentAmount: interest,
                        }
                    }));
                    console.log(asset?.transactionHistory)
                    dispatch(updateAsset({
                        ...asset,
                        assetId: asset.assetId,
                        compoundedValue: interest,
                        profit: interest - asset?.amountInvested,
                        totalInterestEarned: (asset.totalInterestEarned ?? 0) + profit,
                        balance: interest,
                    }));
                } else {
                    const interestCalculator = new InterestCalculator(
                        item.currentAmount,
                        currentNAV,
                        "LIQUID",
                        entryPrice,
                        exitPrice
                    );
                    const interest = interestCalculator.getCompoundInterest();
                    const profit = interest - (asset.amountInvested ?? 0);
                    dispatch(updateTransaction({
                        assetId: asset.assetId,
                        transaction: {
                            ...item,
                            entry: entryPrice,
                            exit: exitPrice,
                            currentAmount: interest,
                        }
                    }));
                    dispatch(updateAsset({
                        ...asset,
                        assetId: asset.assetId,
                        compoundedValue: interest,
                        profit: interest - asset?.amountInvested,
                        totalInterestEarned: (asset.totalInterestEarned ?? 0) + profit,
                        balance: interest,
                    }));
                }


            });
        });
    }
});
