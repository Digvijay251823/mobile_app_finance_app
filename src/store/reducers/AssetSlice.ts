import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getAssets, getAssetThunk, removeAsset, addAsset as storeAsset } from "../../services/getAssets";
import { updateAsset as updateAssetDetails } from "../../services/getAssets";
import { removeData } from "../storage";
import { Asset } from "../../types/types";

type Transaction = {
    assetId: string;
    id: string;
    amount: number;
    currentPeriod: number;
    rate: number;
    entry?: number;//for arbitrage
    exit?: number;//for arbitrage
    profit: number;
    exits?: { period: number, amount: number }[]
    currentAmount: number,
    date: string;
    type: "deposit" | "withdrawal" | "investment" | "sell";
    method?: "UPI" | "Bank Transfer" | "Credit Card" | "Cash";
};


type AssetsState = {
    assets: Asset[];
};

const initialState: AssetsState = {
    assets: [],
};

const assetSlice = createSlice({
    name: "assets",
    initialState,
    reducers: {
        addAsset: (state, action: PayloadAction<Asset>) => {
            const existingAsset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (existingAsset) {
                // Update existing asset
                existingAsset.amountInvested = (existingAsset.amountInvested ?? 0) + Number(action?.payload?.amountInvested);
                existingAsset.balance = (existingAsset.balance ?? 0) + Number(action?.payload?.balance);
                existingAsset.transactionHistory.push(...action.payload.transactionHistory);
            } else {
                console.log(action?.payload)
                state.assets.push(action.payload);
            }
            state.assets?.map((item: Asset) => { storeAsset(item); })
        },
        updateAsset: (state, action: PayloadAction<Partial<Asset> & { assetId: string }>) => {
            const asset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (asset) {
                Object.assign(asset, action.payload);
                updateAssetDetails(asset)
            }
        },
        updateTransaction: (state, action: PayloadAction<{ assetId: string, transaction: Transaction }>) => {
            const asset = state.assets.find(a => a.assetId === action.payload.assetId);
            if (asset) {
                asset.transactionHistory = asset.transactionHistory.map(transaction =>
                    transaction.id === action.payload.transaction.id
                        ? { ...transaction, ...action.payload.transaction } // Update transaction
                        : transaction
                );
                updateAssetDetails(asset); // Persist the update
            }
        },
        addTransaction: (state, action: PayloadAction<{ assetId: string; transaction: Transaction }>) => {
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
        setAssets: (state, action: PayloadAction<Asset[]>) => {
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
