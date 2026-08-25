import { createSlice } from '@reduxjs/toolkit';

const persisted = JSON.parse(localStorage.getItem('auth') || 'null');

const initialState = {
  user: persisted?.user || null,
  token: persisted?.token || null,
  isAuthenticated: Boolean(persisted?.token),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user ?? state.user;
      state.token = token ?? state.token;
      state.isAuthenticated = true;
      localStorage.setItem('auth', JSON.stringify({ user: state.user, token: state.token }));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('auth');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';
