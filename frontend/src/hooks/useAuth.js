import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authApi } from "../api/auth";
import { toApiError } from "../api/client";
import { authenticated, checking, sessionFailed, sessionRestored, signedOut } from "../state/authSlice";

export const useAuth = () => useSelector((state) => state.auth);

export function useSession() {
  const dispatch = useDispatch();
  const started = useRef(false);
  const restore = useCallback(async () => {
    dispatch(checking());
    try {
      await authApi.refresh();
      const user = await authApi.me();
      dispatch(sessionRestored(user));
    } catch (error) {
      const failure = toApiError(error);
      if (failure.status === 401) dispatch(signedOut(null));
      else dispatch(sessionFailed(failure.message));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      void restore();
    }
  }, [restore]);
  return { restore };
}

export function useAuthActions() {
  const dispatch = useDispatch();
  const [pending, setPending] = useState(false);
  const inFlight = useRef(false);

  async function submit(credentials, mode) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    try {
      const data = mode === "register" && "name" in credentials
        ? await authApi.register(credentials)
        : await authApi.login({ email: credentials.email, password: credentials.password });
      dispatch(authenticated(data));
    } catch (error) {
      throw toApiError(error);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  async function logout() {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    try {
      await authApi.logout();
      dispatch(signedOut("You've been signed out. See you soon."));
    } catch (error) {
      const failure = toApiError(error);
      if (failure.status === 401) dispatch(signedOut("Your session has ended."));
      else throw failure;
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return { submit, logout, pending };
}
