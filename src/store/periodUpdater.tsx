import { Middleware } from "@reduxjs/toolkit";
import { incrementPeriod, setPeriod, startPeriod, updateProgress } from "../store/PeriodSlice";
import { RootState } from ".";
import { getAssets } from "../services/getAssets";
import { sound } from "../utils/SoundPlayer";
import { setCurrentAccountValue } from "./AccountSlice";
import { showToast } from "./ToastSlicer";
import { ThunkDispatch } from "@reduxjs/toolkit";

const totalTime = 30 * 1000; // 30 seconds
const updateInterval = 500; // Every 500ms
const partitions = 10; // Update at 10% intervals

let intervalId: NodeJS.Timeout | null = null;
let hasTriggeredOnce = false;

const periodUpdaterMiddleware: Middleware = (store) => (next) => (action) => {
    const result = next(action);
    const state: RootState = store.getState();

    if (!hasTriggeredOnce) {
        (async () => {
            const assets = await getAssets();
            if (assets?.length > 0 || state?.assets?.assets?.length > 0) {
                store.dispatch(startPeriod());
                hasTriggeredOnce = true;
            }
        })();
    }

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
                // sound?.play()
                const dispatch = store.dispatch as ThunkDispatch<RootState, unknown, any>;
                dispatch((dispatch, getState) => {
                    const currentValue = getState().account.currentAccountValue;
                    dispatch(setCurrentAccountValue(currentValue + 30000));
                });
            }


        }, updateInterval);
    }

    return result;
};

export default periodUpdaterMiddleware;
