import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getAssets, getAssetThunk, removeAsset, addAsset as storeAsset } from "../../services/getAssets";
import { updateAsset as updateAssetDetails } from "../../services/getAssets";
import { removeData } from "../storage";
import { Asset } from "../../types/types";
import { TransactionInterface, UserAssetInterface } from "../../types/interfaces";
import { AssetType } from "../actions/CompoundThunk";

type AssetsState = {
    assets: AssetType[];
};

const initialState: AssetsState = {
    assets: [],
};

const assetSlice = createSlice({
    name: "assets",
    initialState,
    reducers: {
        addAsset: (state, action: PayloadAction<AssetType>) => {
            const existingAsset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (existingAsset) {
                existingAsset.amountInvested = (existingAsset.amountInvested ?? 0) + Number(action?.payload?.amountInvested);
                existingAsset.balance = (existingAsset.balance ?? 0) + Number(action?.payload?.balance);
                existingAsset.transactionHistory.push(...action.payload.transactionHistory);
            } else {
                state.assets.push(action.payload);
            }
            state.assets?.map((item: AssetType) => { storeAsset(item); })
        },
        updateAsset: (state, action: PayloadAction<AssetType | { assetId: string, entry?: number, balance?: number, amountInvested?: number }>) => {
            const asset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (asset) {
                Object.assign(asset, action.payload);
                updateAssetDetails(asset)
            }
        },
        updateTransaction: (state, action: PayloadAction<{ assetId: string, transaction: TransactionInterface }>) => {
            const asset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (asset) {
                asset.transactionHistory = asset.transactionHistory.map((transaction: TransactionInterface) =>
                    transaction.id === action.payload.transaction.id
                        ? { ...transaction, ...action.payload.transaction }
                        : transaction
                );
                updateAssetDetails(asset);
            }
        },
        addTransaction: (state, action: PayloadAction<{ assetId: string; transaction: TransactionInterface }>) => {
            const asset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (asset) {
                asset.transactionHistory.push(action.payload.transaction);
            }
        },
        deleteAsset: (state, action: PayloadAction<string>) => {
            state.assets = state.assets.filter(a => a.assetId !== action.payload);
            removeAsset(action?.payload)
        },
        deleteAssets: (state, action: PayloadAction<string>) => {
            state.assets = []
            removeData("assets")
        },
        setAssets: (state, action: PayloadAction<UserAssetInterface[]>) => {
            state.assets = action.payload;
            if (action?.payload?.length <= 0) {
                const assets: any = getAssets()
                state.assets = assets
            }
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAssetThunk.fulfilled, (state, action) => {
            state.assets = action.payload;
        });
    }
});

export const { addAsset, updateAsset, deleteAsset, setAssets, updateTransaction, addTransaction, deleteAssets } = assetSlice.actions;
export default assetSlice.reducer;
