import { configureStore } from '@reduxjs/toolkit';
import periodUpdaterMiddleware from './middlewares/periodUpdater';
import rootReducer from './rootReducer';
import { middlewareController } from './middlewares/middlewareController';
import { navMiddleware } from './middlewares/navMiddlewares';
import { FinanceApi } from '../services/api';
import { thunk } from 'redux-thunk';

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware()
            .concat(periodUpdaterMiddleware).concat(middlewareController(navMiddleware)).concat(FinanceApi.middleware).concat(thunk);
    }
});
export type AppDispatch = typeof store.dispatch;

export default store;
