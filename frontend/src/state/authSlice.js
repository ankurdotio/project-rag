import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  status: "checking",
  error: null,
  notice: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authenticated(state, { payload }) {
      state.user = payload.user;
      state.accessToken = payload.accessToken;
      state.status = "authenticated";
      state.error = null;
      state.notice = null;
    },
    tokenReceived(state, { payload }) {
      state.accessToken = payload;
    },
    sessionRestored(state, { payload }) {
      state.user = payload;
      state.status = "authenticated";
      state.error = null;
      state.notice = null;
    },
    signedOut(_state, { payload }) {
      return { ...initialState, status: "anonymous", notice: payload };
    },
    checking(state) {
      state.status = "checking";
      state.error = null;
    },
    sessionFailed(state, { payload }) {
      state.status = "error";
      state.error = payload;
    },
  },
});

export const { authenticated, tokenReceived, sessionRestored, signedOut, checking, sessionFailed } = authSlice.actions;
export default authSlice.reducer;
