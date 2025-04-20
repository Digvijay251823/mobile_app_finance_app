import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PeriodState {
    provided_time: number;///in months
    disabled: boolean;///disabled if no asset is used
    pocketCash: number;//tracking the pocket cash
    availableBalance: number;
    current_month: number;
    current_progress: number;
    progress: number;
}

const initialState: PeriodState = {
    provided_time: 12,
    disabled: true,
    pocketCash: 30000,
    current_month: 1,
    current_progress: 0,
    availableBalance: 30000,
    progress: 0
};

const periodSlice = createSlice({
    name: 'period',
    initialState,
    reducers: {
        setPeriod: (state, action: PayloadAction<number>) => {
            state.provided_time = action.payload;
            state.current_month = action?.payload;
            state.availableBalance = 30000;
        },
        startPeriod: (state) => {
            state.disabled = false;
        },
        incrementPeriod: (state) => {
            if (state.provided_time > state.current_month) {
                state.current_month += 1;
            } else {
                state.disabled = true;
            }
        },
        pausePeriod: (state) => {
            state.disabled = true
        },
        resumePeriod: (state) => {
            state.disabled = false
        },
        updateProgress: (state, action) => {
            state.progress = action?.payload
        },
        resetPeriod: (state) => {
            state.disabled = true;
            state.current_month = 0;
            state.provided_time = 0;
            state.pocketCash = 30000;
        }
    },
});

export const { setPeriod, incrementPeriod, pausePeriod, resumePeriod, resetPeriod, updateProgress, startPeriod } = periodSlice.actions;
export default periodSlice.reducer;
