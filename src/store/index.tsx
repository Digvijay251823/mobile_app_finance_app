import { configureStore } from '@reduxjs/toolkit';
import periodUpdaterMiddleware from './middlewares/periodUpdater';
import rootReducer from './rootReducer';
import { middlewareController } from './middlewares/middlewareController';
import { navMiddleware } from './middlewares/navMiddlewares';
import { FinanceApi } from '../services/api';

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware()
            .concat(periodUpdaterMiddleware).concat(middlewareController(navMiddleware)).concat(FinanceApi.middleware);
    }
});
export type AppDispatch = typeof store.dispatch;

export default store;
