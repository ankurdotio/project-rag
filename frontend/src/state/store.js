import { configureStore } from "@reduxjs/toolkit";
import { connectSession } from "../api/client";
import authReducer, { signedOut, tokenReceived } from "./authSlice";

export const store = configureStore({ reducer: { auth: authReducer } });

connectSession({
  getToken: () => store.getState().auth.accessToken,
  setToken: (token) => store.dispatch(tokenReceived(token)),
  expire: () => store.dispatch(signedOut(
    store.getState().auth.status === "authenticated"
      ? "Your session has ended. Please sign in again."
      : null,
  )),
});
