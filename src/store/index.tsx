import { configureStore } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import toastReducer from './ToastSlicer';
import periodReducer from './PeriodSlice';
import periodUpdaterMiddleware from './periodUpdater';
import assetReducer from './AssetSlice';
import accountSlicer from './AccountSlice';
import fixedTimerSlicer from './Fixed_Income_ProgressSlice';

const store = configureStore({
    reducer: {
        auth: authReducer,
        toast: toastReducer,
        progress: periodReducer,
        assets: assetReducer,
        account: accountSlicer,
        Fixed_timerReducer: fixedTimerSlicer
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(periodUpdaterMiddleware)
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
