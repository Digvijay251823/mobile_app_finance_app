import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./reducers/AuthSlice";
import toastReducer from "./reducers/ToastSlicer";
import periodReducer from "./reducers/PeriodSlice";
import assetReducer from "./reducers/AssetSlice";
import accountSlicer from "./reducers/AccountSlice";
import navAssetReducer from "./reducers/navSlice";
import fixedTimerSlicer from "./reducers/Fixed_Income_ProgressSlice";
import { FinanceApi } from "../services/api";

const rootReducer = combineReducers({
    auth: authReducer,
    toast: toastReducer,
    progress: periodReducer,
    assets: assetReducer,
    account: accountSlicer,
    Fixed_timerReducer: fixedTimerSlicer,
    navAssetReducer: navAssetReducer,
    [FinanceApi.reducerPath]: FinanceApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
