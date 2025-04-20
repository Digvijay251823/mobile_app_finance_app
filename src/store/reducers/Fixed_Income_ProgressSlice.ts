import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AssetProgressState {
    [assetType: string]: {
        [id: string]: {
            startMonth: number;
            maturityMonth: number;
            totalDuration: number;
            progress: number; // 1 to 0
        };
    };
}

const initialState: AssetProgressState = {};

const assetsSlice = createSlice({
    name: 'assetsmaturity',
    initialState,
    reducers: {
        setAssetLifecycle: (
            state,
            action: PayloadAction<{
                assetType: string;
                id: string;
                startMonth: number;
                maturityMonth: number;
            }>
        ) => {
            const { assetType, id, startMonth, maturityMonth } = action.payload;
            const totalDuration = maturityMonth - startMonth;
            if (!state[assetType]) state[assetType] = {};
            state[assetType][id] = {
                startMonth,
                maturityMonth,
                totalDuration,
                progress: 1,
            };
        },

        updateAssetProgressForMonth: (
            state,
            action: PayloadAction<{ currentMonth: number }>
        ) => {
            const { currentMonth } = action.payload;

            Object.keys(state).forEach((assetType) => {
                Object.keys(state[assetType]).forEach((id) => {
                    const asset = state[assetType][id];
                    const monthsPassed = currentMonth - asset.startMonth;
                    const progress =
                        1 - monthsPassed / asset.totalDuration;
                    state[assetType][id].progress = Math.max(progress, 0);
                });
            });
        },
        setProgress: (
            state,
            action: PayloadAction<{ assetType: string; id: string; progress: number }>
        ) => {
            const { assetType, id, progress } = action.payload;
            if (state[assetType]?.[id]) {
                state[assetType][id].progress = progress;
            }
        },
    },
});

export const { setAssetLifecycle, updateAssetProgressForMonth, setProgress } = assetsSlice.actions;
export default assetsSlice.reducer;
