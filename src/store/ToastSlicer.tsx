import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the initial state for the toast
interface ToastState {
    message: string;
    isVisible: boolean;
    type: 'success' | 'error' | 'info'; // You can expand this if you have more types
}

const initialState: ToastState = {
    message: '',
    isVisible: false,
    type: 'info',
};

// Create a slice of the store for the toast
const toastSlice = createSlice({
    name: 'toast',
    initialState,
    reducers: {
        showToast: (state, action: PayloadAction<{ message: string; type: 'success' | 'error' | 'info' }>) => {
            state.isVisible = true;
            state.message = action.payload.message;
            state.type = action.payload.type;
        },
        hideToast: (state) => {
            console.log(state)
            state.isVisible = initialState.isVisible
            state.message = initialState.message;
            state.type = initialState.type;
        },
    },
});

// Export the actions and reducer

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
