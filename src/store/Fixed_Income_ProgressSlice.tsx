// store/assetsSlice.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AssetProgressState {
    [assetType: string]: {
        [id: string]: number; // Store progress for each asset instance
    };
}

const initialState: AssetProgressState = {};

const assetsSlice = createSlice({
    name: 'assets',
    initialState,
    reducers: {
        setProgress: (
            state,
            action: PayloadAction<{ assetType: string; id: string; progress: number }>
        ) => {
            const { assetType, id, progress } = action.payload;
            if (!state[assetType]) state[assetType] = {};
            state[assetType][id] = progress;

            // ✅ Save progress in AsyncStorage
            AsyncStorage.setItem(`progress_${assetType}_${id}`, JSON.stringify(progress));
        },

        decrementProgress: (
            state,
            action: PayloadAction<{ assetType: string; id: string; step: number }>
        ) => {
            const { assetType, id, step } = action.payload;
            if (state[assetType] && state[assetType][id] > 0) {
                state[assetType][id] = Math.max(0, state[assetType][id] - step);

                // ✅ Update stored progress
                AsyncStorage.setItem(`progress_${assetType}_${id}`, JSON.stringify(state[assetType][id]));
            }
        },
    },
});

export const { setProgress, decrementProgress } = assetsSlice.actions;
export default assetsSlice.reducer;
