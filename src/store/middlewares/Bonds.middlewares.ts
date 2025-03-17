import { Middleware } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setProgress } from '../reducers/Fixed_Income_ProgressSlice';

const timers: { [key: string]: NodeJS.Timeout } = {}; // Store timers per asset

const bondsProgressMiddleware: Middleware = (store) => (next) => async (action: any) => {
    if (action.type === 'assetsmaturity/setProgress') {
        const { assetType, id, progress } = action.payload;

        const totalTime = 30000 * progress; // Convert months to milliseconds
        const intervalTime = 500; // Update every 500ms

        const assetKey = `${assetType}_${id}`; // Unique identifier per asset

        // ✅ Clear any existing timer before starting a new one
        if (timers[assetKey]) {
            clearInterval(timers[assetKey]);
        }
        let elapsedTime = 0;
        timers[assetKey] = setInterval(async () => {
            elapsedTime += intervalTime;
            const newProgress = Math.max(1 - elapsedTime / totalTime, 0);

            store.dispatch(setProgress({ assetType, id, progress: newProgress }));
            await AsyncStorage.setItem(`progress_${assetKey}`, JSON.stringify(newProgress));

            if (newProgress === 0) {
                clearInterval(timers[assetKey]);
                delete timers[assetKey]; // ✅ Remove completed timer
            }
        }, intervalTime);
    }

    return next(action);
};

export default bondsProgressMiddleware;
