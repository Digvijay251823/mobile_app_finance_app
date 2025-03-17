import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '../../types/types';

// Define the state structure
interface AccountBalanceState {
    salary: number
    currentAccountValue: number;
    initialAccountValue: number;
    profit: number;
    totalNetWorth: number;
    transactions: Transaction[],
}

const initialState: AccountBalanceState = {
    salary: 0,
    initialAccountValue: 0,
    currentAccountValue: 0,
    profit: 0,
    totalNetWorth: 0,
    transactions: []
};

// Create the slice
const accountBalanceSlice = createSlice({
    name: 'accountBalance',
    initialState,
    reducers: {
        setCurrentAccountValue: (state, action: PayloadAction<number>) => {
            state.currentAccountValue = action.payload;
        },
        updateBalances: (state, action: PayloadAction<{ currentAccountValue: number; totalNetWorth: number }>) => {
            state.currentAccountValue += action.payload.currentAccountValue;
            state.totalNetWorth += action.payload.totalNetWorth;
        },
        addAccountTransaction: (state, action) => {
            const { assetId, type, amount } = action.payload;
            state.transactions.push(action.payload);

            // Adjust balance based on transaction type
            if (type === "buy") {
                state.currentAccountValue -= amount;  // Deduct on buy
            } else {
                state.currentAccountValue += amount;  // Add on sell/profit/interest
            }
        },
    },
});

// Export actions and reducer
export const { setCurrentAccountValue, updateBalances } = accountBalanceSlice.actions;
export default accountBalanceSlice.reducer;
