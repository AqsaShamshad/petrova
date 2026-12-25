// authSlice.ts
import { TUser } from "@/lib/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type TInitialState = {
  user: TUser | null;
  authStatus: 'checking' | 'authenticated' | 'unauthenticated';
  loading: boolean;
};

const initialState: TInitialState = {
  authStatus: 'checking',
  user: null,
  loading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<TUser>) => {
      state.user = action.payload;
      state.authStatus = 'authenticated';
      state.loading = false;
    },
    setUser: (state, action: PayloadAction<TUser | null>) => {
      state.user = action.payload;
      state.authStatus = action.payload ? 'authenticated' : 'unauthenticated';
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    authCheckComplete: (state) => {
      if (state.authStatus === 'checking') {
        state.authStatus = 'unauthenticated';
      }
      state.loading = false;
    },
    logout: (state) => {
      state.authStatus = 'unauthenticated';
      state.user = null;
      state.loading = false;
    },
      setAuthStatus: (state, action) => {
      state.authStatus = action.payload;
    },

  },
});

export const { loginSuccess, setUser, setLoading, authCheckComplete, logout , setAuthStatus } = authSlice.actions;
export default authSlice.reducer;