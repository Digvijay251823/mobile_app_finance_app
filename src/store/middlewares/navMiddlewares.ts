import { Middleware } from "@reduxjs/toolkit";
import { setCurrentNav, setNavIndex, setNetChange, setPreviousNav } from "../reducers/navSlice";
import { RootState } from "../rootReducer"; // adjust path if needed

const intervals: Record<string, NodeJS.Timeout> = {};

export const navMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
    const result = next(action);
    const state = store.getState();

    const isProgressActive = !state.progress.disabled;

    if (isProgressActive) {
        const navState = state.navAssetReducer;
        Object.entries(navState).forEach(([assetId, assetData]) => {
            const navData = assetData?.navData ?? [];
            if (!intervals[assetId] && navData.length > 0) {
                let index = assetData.index ?? 0;

                intervals[assetId] = setInterval(() => {
                    const current = navData[index];
                    const previous = navData[index - 1] ?? 0;
                    console.log(current)
                    if (index < navData.length) {
                        store.dispatch(setNavIndex({ assetId, index }));
                        store.dispatch(setCurrentNav({ assetId, value: current }));
                        store.dispatch(setPreviousNav({ assetId, value: previous }));
                        store.dispatch(setNetChange({ assetId, value: current - previous }));
                        index++;
                    } else {
                        clearInterval(intervals[assetId]);
                        delete intervals[assetId];
                    }
                }, 1000);
            }
        });
    } else {
        Object.keys(intervals).forEach((assetId) => {
            clearInterval(intervals[assetId]);
            delete intervals[assetId];
        });
    }

    return result;
};
