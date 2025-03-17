import { Middleware } from "@reduxjs/toolkit";
import { RootState } from "../rootReducer";

export const middlewareController = (middleware: Middleware<{}, RootState>): Middleware => (store) => (next) => (action: any) => {
    const state = store.getState()
    if (state.progress?.disabled) {
        return next(action); // Skip middleware execution
    }
    return middleware(store)(next)(action);
};

