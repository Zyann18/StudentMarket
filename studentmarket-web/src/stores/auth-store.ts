"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEMO_USERS } from "@/data/users";
import { STORAGE_KEYS } from "@/lib/constants";
import type { UserProfile, UserRole } from "@/types";

interface AuthState {
  user: UserProfile | null;
  role: UserRole | null;
  demoMode: boolean;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setSession: (user: UserProfile, role: UserRole, demoMode?: boolean) => void;
  switchDemoRole: (role: UserRole) => void;
  openSellerDashboardForUser: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      role: null,
      demoMode: true,
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setSession: (user, role, demoMode = true) =>
        set({ user, role, demoMode }),
      switchDemoRole: (targetRole) =>
        set({
          role: targetRole,
          user: DEMO_USERS[targetRole],
          demoMode: true,
        }),
      openSellerDashboardForUser: () => {
        const current = get().user;
        if (!current) return;
        set({ role: "seller", user: { ...current, role: "seller" } });
      },
      logout: () => set({ user: null, role: null }),
    }),
    {
      name: STORAGE_KEYS.auth,
      partialize: (state) => ({
        user: state.user,
        role: state.role,
        demoMode: state.demoMode,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
