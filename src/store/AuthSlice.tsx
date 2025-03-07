import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the initial state for the auth
interface AuthState {
    isAuthenticated: boolean;
    user: {
        id: string | null;
        name: string | null;
        email: string | null;
    };
    token: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: {
        id: null,
        name: null,
        email: null,
    },
    token: null,
};

// Create the auth slice
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ user: AuthState['user']; token: string }>) => {
            console.log(action?.payload)
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = { id: null, name: null, email: null };
            state.token = null;
        },
        updateUser: (state, action: PayloadAction<AuthState['user']>) => {
            state.user = action.payload;
        },
    },
});

// Export actions and reducer
export const { login, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
