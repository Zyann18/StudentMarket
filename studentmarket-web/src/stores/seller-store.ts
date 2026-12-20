"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_SELLERS } from "@/data/sellers";
import { STORAGE_KEYS } from "@/lib/constants";
import type { SellerStore } from "@/types";
import { useUserStore } from "./user-store";

interface SellerState {
  sellers: SellerStore[];
  submitApplication: (store: SellerStore) => void;
  updateStore: (id: string, patch: Partial<SellerStore>) => void;
  approveSeller: (id: string) => void;
  rejectSeller: (id: string, reason: string) => void;
  reset: () => void;
}

export const useSellerStore = create<SellerState>()(
  persist(
    (set, get) => ({
      sellers: INITIAL_SELLERS,
      submitApplication: (store) => {
        set((state) => {
          const exists = state.sellers.some(
            (s) => s.ownerUserId === store.ownerUserId
          );
          if (exists) {
            return {
              sellers: state.sellers.map((s) =>
                s.ownerUserId === store.ownerUserId ? store : s
              ),
            };
          }
          return { sellers: [store, ...state.sellers] };
        });
        useUserStore.getState().assignStore(store.ownerUserId, store.id);
      },
      updateStore: (id, patch) =>
        set((state) => ({
          sellers: state.sellers.map((s) =>
            s.id === id ? { ...s, ...patch } : s
          ),
        })),
      approveSeller: (id) => {
        const target = get().sellers.find((s) => s.id === id);
        set((state) => ({
          sellers: state.sellers.map((s) =>
            s.id === id
              ? {
                  ...s,
                  verificationStatus: "approved",
                  rejectionReason: undefined,
                  verificationHistory: [
                    {
                      date: new Date().toISOString(),
                      action: "Approved",
                      note: "Verified by campus admin (demo workflow).",
                    },
                    ...s.verificationHistory,
                  ],
                }
              : s
          ),
        }));
        if (target) {
          useUserStore
            .getState()
            .assignStore(target.ownerUserId, target.id, "seller");
        }
      },
      rejectSeller: (id, reason) =>
        set((state) => ({
          sellers: state.sellers.map((s) =>
            s.id === id
              ? {
                  ...s,
                  verificationStatus: "rejected",
                  rejectionReason: reason.trim(),
                  verificationHistory: [
                    {
                      date: new Date().toISOString(),
                      action: "Rejected",
                      note: reason.trim(),
                    },
                    ...s.verificationHistory,
                  ],
                }
              : s
          ),
        })),
      reset: () => set({ sellers: INITIAL_SELLERS }),
    }),
    { name: STORAGE_KEYS.sellers }
  )
);
