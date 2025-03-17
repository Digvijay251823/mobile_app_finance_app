import { Middleware } from "@reduxjs/toolkit";
import { incrementPeriod, updateProgress } from "../reducers/PeriodSlice";
import { RootState } from "../rootReducer";
import { showToast } from "../reducers/ToastSlicer";

const totalTime = 30 * 1000; // 30 seconds
const updateInterval = 100; // Every 500ms
const partitions = 10; // Update at 10% intervals

let intervalId: NodeJS.Timeout | null = null;
let hasTriggeredOnce = false;

const periodUpdaterMiddleware: Middleware = (store) => (next) => (action) => {
    const result = next(action);
    const state: RootState = store.getState();

    if (state.progress.disabled) {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        return result;
    }

    if (!intervalId) {
        let elapsed = 0;
        let currentPartition = 0;

        intervalId = setInterval(() => {
            elapsed += updateInterval;
            const progress = elapsed / totalTime;

            if (progress >= (currentPartition + 1) / partitions) {
                store.dispatch(updateProgress(progress));
                currentPartition++;
            }

            if (elapsed >= totalTime) {
                store.dispatch(incrementPeriod());
                elapsed = 0;
                currentPartition = 0;
                store.dispatch(showToast({ message: "Salary has been credited", type: "success" }));
            }
        }, updateInterval);
    }

    return result;
};

export default periodUpdaterMiddleware;
