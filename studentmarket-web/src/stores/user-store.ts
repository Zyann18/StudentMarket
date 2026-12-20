"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_USERS } from "@/data/users";
import { STORAGE_KEYS } from "@/lib/constants";
import type { UserProfile, UserRole } from "@/types";

interface UserState {
  users: UserProfile[];
  toggleRestriction: (userId: string) => void;
  assignStore: (userId: string, storeId: string, role?: UserRole) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      users: INITIAL_USERS,
      toggleRestriction: (userId) =>
        set((state) => ({
          users: state.users.map((u) =>
            u.id === userId
              ? { ...u, status: u.status === "active" ? "restricted" : "active" }
              : u
          ),
        })),
      assignStore: (userId, storeId, role) =>
        set((state) => ({
          users: state.users.map((u) =>
            u.id === userId
              ? { ...u, storeId, role: role ?? u.role }
              : u
          ),
        })),
      reset: () => set({ users: INITIAL_USERS }),
    }),
    { name: STORAGE_KEYS.users }
  )
);
