import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AssetNavState {
    entry: number;
    index: number;
    navData: number[];
    currentNAV: number;
    netChange: number;
    previousNAV: number;
}

export interface NavState {
    [assetId: string]: AssetNavState;
}

const createDefaultAssetNav = (): AssetNavState => ({
    entry: 0,
    index: 0,
    navData: [],
    currentNAV: 0,
    netChange: 0,
    previousNAV: 0,
});

const initialState: NavState = {};

const navSlice = createSlice({
    name: 'nav',
    initialState,
    reducers: {
        setNavIndex: (state, action: PayloadAction<{ assetId: string; index: number }>) => {
            const { assetId, index } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].index = index;
        },
        setNavData: (state, action: PayloadAction<{ assetId: string; navData: number[] }>) => {
            const { assetId, navData } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].navData = navData;
        },
        setCurrentNav: (state, action: PayloadAction<{ assetId: string; value: number }>) => {
            const { assetId, value } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].currentNAV = value;
        },
        setPreviousNav: (state, action: PayloadAction<{ assetId: string; value: number }>) => {
            const { assetId, value } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].previousNAV = value;
        },
        setNetChange: (state, action: PayloadAction<{ assetId: string; value: number }>) => {
            const { assetId, value } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].netChange = value;
        },
        setEntryPoint: (state, action: PayloadAction<{ assetId: string; value: number }>) => {
            const { assetId, value } = action.payload;
            state[assetId] ??= createDefaultAssetNav();
            state[assetId].entry = value;
        },
    },
});

export const {
    setNavIndex,
    setNavData,
    setCurrentNav,
    setPreviousNav,
    setNetChange,
    setEntryPoint
} = navSlice.actions;

export default navSlice.reducer;
