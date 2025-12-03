import { UserAssetInterface } from "../../types/interfaces";
import { CompoundManager } from "../../utils/CompoundManager";
import { AppDispatch } from "../index";
import { addAsset, updateAsset } from "../reducers/AssetSlice";
import { RootState } from "../rootReducer";

export type AssetType = Pick<UserAssetInterface, "assetId" | "transactionHistory" | "id" | "amountInvested" | "balance" | "entry" | "assets" | "assetType" | "interestRate" | "totalInterestEarned" | "profit" | "period" | "currentPeriod" | "compoundedValue" | "assetId" | "name" | "level" | "available_periods" | "assetId" | "startDate" | "maturityDate" | "risk" | "reward" | "liquidity" | "taxation" | "remainingPeriods" | "sequence">

export const compoundAssetThunk = (asset: AssetType) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        const state = getState();
        const navState = state.navAssetReducer[asset.id];
        const month = state.progress?.current_month;
        const assetInStore = state.assets.assets.find((a) => a.assetId === asset.assetId);
        console.log("This is Transaction history For ", asset.assetType, asset.transactionHistory);
        if (!assetInStore) {
            const updatedNav = asset.transactionHistory?.map((item: any) => ({
                ...item,
                entryPeriod: month,
                entry: navState?.entry ?? 0,
                exit: 0,
                currentPeriod: month,
            }));

            const assetToStore = {
                ...asset,
                entry: navState?.entry ?? 0,
                transactionHistory: updatedNav,
            };
            dispatch(addAsset(assetToStore));
            return Promise.resolve({ added: true, asset: assetToStore });
        } else {
            const CompoundedFormula = new CompoundManager(asset as UserAssetInterface, navState?.previousNAV ?? 0, month);
            const updatedTransactionHistory = CompoundedFormula.getInterestSummary();
            console.log("this is the compounded value for ", asset.assetType," : ",CompoundedFormula)
            dispatch(updateAsset({ ...updatedTransactionHistory.asset, assetId: asset.assetId }));
            return Promise.resolve({ added: false, updatedTransactionHistory });
        }
    };
};
