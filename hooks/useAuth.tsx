"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AuthService } from "@/services/auth.service";
import type { AuthState } from "@/types/auth";

type AuthContextValue = AuthState & {
  refreshUser: () => Promise<void>;
  loginWithGoogle: (callbackUrl?: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });

  const refreshUser = useCallback(async () => {
    const controller = new AbortController();

    setState((current) => ({ ...current, isLoading: true, error: null }));

    try {
      const user = await AuthService.getCurrentUser(controller.signal);
      setState({ user, isLoading: false, error: null });
    } catch (error) {
      setState({
        user: null,
        isLoading: false,
        error: error instanceof Error ? error.message : "Session check failed.",
      });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialUser() {
      try {
        const user = await AuthService.getCurrentUser(controller.signal);
        setState({ user, isLoading: false, error: null });
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({
            user: null,
            isLoading: false,
            error: error instanceof Error ? error.message : "Session check failed.",
          });
        }
      }
    }

    void loadInitialUser();

    return () => controller.abort();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      refreshUser,
      loginWithGoogle: (callbackUrl?: string) => AuthService.continueWithGoogle(callbackUrl),
      logout: () => AuthService.logout(),
    }),
    [refreshUser, state],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      {state.error ? (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-[80] max-w-sm rounded-lg border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm text-red-100 shadow-2xl shadow-black/35 backdrop-blur-2xl"
        >
          {state.error}
        </div>
      ) : null}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
