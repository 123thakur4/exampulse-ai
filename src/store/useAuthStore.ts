"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface AuthAccount {
  id: string;
  fullName: string;
  email: string;
  password: string;
  createdAt: string;
}

interface AuthState {
  accounts: AuthAccount[];
  currentUser: Omit<AuthAccount, "password"> | null;
  isLoggedIn: boolean;
  registerAccount: (
    fullName: string,
    email: string,
    password: string
  ) => { ok: boolean; error?: string };
  loginAccount: (
    email: string,
    password: string
  ) => { ok: boolean; error?: string };
  logoutAccount: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accounts: [],
      currentUser: null,
      isLoggedIn: false,

      registerAccount: (fullName, email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        const exists = get().accounts.some(
          (acc) => acc.email === normalizedEmail
        );
        if (exists) {
          return {
            ok: false,
            error: "An account with this email already exists. Please log in.",
          };
        }

        const newAccount: AuthAccount = {
          id: `ep_usr_${Date.now()}`,
          fullName: fullName.trim(),
          email: normalizedEmail,
          password,
          createdAt: new Date().toISOString(),
        };

        const { password: _ignored, ...safeUser } = newAccount;

        set((state) => ({
          accounts: [...state.accounts, newAccount],
          currentUser: safeUser,
          isLoggedIn: true,
        }));

        return { ok: true };
      },

      loginAccount: (email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        const matched = get().accounts.find(
          (acc) => acc.email === normalizedEmail && acc.password === password
        );

        if (!matched) {
          return {
            ok: false,
            error: "Invalid email or password. Please check your credentials.",
          };
        }

        const { password: _ignored, ...safeUser } = matched;

        set({
          currentUser: safeUser,
          isLoggedIn: true,
        });

        return { ok: true };
      },

      logoutAccount: () =>
        set({
          currentUser: null,
          isLoggedIn: false,
        }),
    }),
    {
      name: "ep_isolated_auth_v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);