import { AppDispatch } from "../index";
import { addAsset, addTransaction, updateAsset, updateTransaction } from "../reducers/AssetSlice";
import { InterestCalculator } from "../../utils/InterestCalculator";
import { RootState } from "../rootReducer";
import { TransactionInterface } from "../../types/interfaces";

export const compoundAssetThunk = (asset: any) => {
    return (dispatch: AppDispatch, getState: () => RootState) => {
        const state = getState();
        const navState = state.navAssetReducer;
        const month = state.progress?.current_month;
        const assetInStore = state.assets.assets.find((a) => a.assetId === asset.assetId);

        if (!assetInStore) {
            const updatedNav = asset.transactionHistory?.map((item: any) => ({
                ...item,
                entryPeriod: month,
                entry: navState[asset.id]?.entry,
                exit: 0,
                currentPeriod: month,
            }));

            const assetToStore = {
                ...asset,
                entry: navState[asset?.id]?.entry ?? 0,
                transactionHistory: updatedNav,
            };
            dispatch(addAsset(assetToStore));
            return;
        }

        let totalProfitThisMonth = 0;
        asset?.transactionHistory?.forEach((item: TransactionInterface) => {
            if ((item?.period ?? 0) < month) {
                if (["FD", "BOND", "SAVING"].includes(asset.assetType)) {
                    const currentAmount = item?.amount ?? 0;
                    const interestCalculator = new InterestCalculator(currentAmount, item?.rate ?? 0, "STABLE");
                    const interest = interestCalculator.getCompoundInterest();
                    const profit = interest - (item?.amount ?? 0);
                    totalProfitThisMonth += profit;
                    dispatch(
                        updateTransaction({
                            assetId: asset?.id,
                            transaction: {
                                ...item,
                                amount: interest,
                                profit,
                                period: month,
                                type: "INTEREST",
                            },
                        })
                    );

                    dispatch(
                        updateAsset({
                            ...asset,
                            profit,
                            balance: interest,
                            currentPeriod: month,
                            totalInterestEarned: (asset?.totalInterestEarned ?? 0) + profit,
                            amountInvested: (asset?.amountInvested ?? 0) + item.amount, // <- key: invested amount grows
                        })
                    );
                } else {
                    const entry = item?.entry;
                    const exit = navState[asset?.id]?.currentNAV;
                    const interestCalculator = new InterestCalculator(item?.amount ?? 0, 0, "LIQUID", entry, exit);
                    const interest = interestCalculator.getCompoundInterest();
                    const profit = interest - (item?.amount ?? 0);

                    totalProfitThisMonth += profit;

                    dispatch(
                        updateTransaction({
                            assetId: asset?.id,
                            transaction: {
                                ...item,
                                exit,
                                amount: interest,
                                profit,
                                period: month,
                            },
                        })
                    );

                    dispatch(
                        updateAsset({
                            ...asset,
                            profit,
                            balance: interest,
                            currentPeriod: month,
                            totalInterestEarned: (asset?.totalInterestEarned ?? 0) + profit,
                            amountInvested: (asset?.amountInvested ?? 0) + item.amount,
                        })
                    );
                }
            }
        });

        const newlyAddedAmount = asset.transactionHistory
            ?.filter((item: any) => (item?.entryPeriod ?? item?.currentPeriod) < month)
            .reduce((sum: any, item: any) => sum + (item?.amount ?? 0), 0) ?? 0;

        const newTransaction: TransactionInterface = {
            id: String(asset?.transactionHistory?.length + 1),
            amount: newlyAddedAmount,
            currentAmount: newlyAddedAmount,
            rate: asset?.transactionHistory?.[0]?.rate ?? 0,
            entry: navState[asset.id]?.currentNAV ?? 0,
            period: month,
            asset: { assetId: asset?.assetId },
            profit: 0,
            exit: 0,
            quantity: 0,
            pricePerUnit: 0,
            type: "BUY",
        };

        dispatch(addTransaction({ assetId: asset.id, transaction: newTransaction }));
        dispatch(updateAsset({
            ...asset,
            amountInvested: (asset.amountInvested ?? 0) + newlyAddedAmount,
            balance: newlyAddedAmount,
            currentPeriod: month
        })
        );
    };
};
