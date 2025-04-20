import AsyncStorage from "@react-native-async-storage/async-storage";
import { Asset } from "../types/types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { UserAssetInterface } from "../types/interfaces";
import { AssetType } from "../store/actions/CompoundThunk";

const ASSETS_KEY = "assets";

export const getAssets = async () => {
    const assets = await AsyncStorage.getItem(ASSETS_KEY);
    return assets ? JSON.parse(assets) : [];
};

export const getAssetThunk = createAsyncThunk("assets/fetchAssets", async (assetId: string) => {
    const rawassets = await getAssets();
    return rawassets
});

// export const getAsset = async (assetId: string) => {
//     const rawassets = await getAssets();
//     const asset = rawassets.find((asset: Asset) => asset.assetId === assetId);
//     return asset
// };

export const getAssetByType = async (assetType: string) => {
    const rawAssets = await getAssets()
    const asset = rawAssets.find((asset: Asset) => asset.assetType === assetType)
    return asset
}
export const addAsset = async (asset: AssetType) => {
    const assets = await getAssets();
    console.log(assets)

    if (assets?.length <= 0) {
        // If no assets exist, create a new array with the new asset
        await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify([asset]));
    } else {
        const existingAssetIndex = assets.findIndex((existingAsset: Asset) => existingAsset.assetId === asset.assetId);
        if (existingAssetIndex !== -1) {
            // Asset exists, so update it
            assets[existingAssetIndex] = { ...assets[existingAssetIndex], ...asset };
            await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
        } else {
            // Asset does not exist, so add the new asset
            assets.push(asset);
            await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
        }
    }
};


export const removeAsset = async (assetId: string) => {
    let assets = await getAssets();
    assets = assets.filter((asset: Asset) => asset.assetId !== assetId);
    await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
};

export const removeAssets = async () => {
    await AsyncStorage.removeItem("assets");
};

export const updateAsset = async (updatedAsset: AssetType) => {
    let assets = await getAssets();
    assets = assets.map((asset: Asset) => asset.assetId === updatedAsset.assetId ? updatedAsset : asset);
    await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
};
export const getAssetByLevel = async (levelId: string) => {
    let assets = await getAssets();
    assets = assets.map((asset: Asset) => asset.levelId === levelId ? asset : []);
    await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
};
export const getAssetByLevelAndAssetType = async (levelId: string, assetType: string) => {
    let assets = await getAssets();
    assets = assets.map((asset: Asset) => asset.levelId === levelId && asset.assetType === assetType ? asset : []);
    await AsyncStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
};
