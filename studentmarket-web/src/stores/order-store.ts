"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_ORDERS } from "@/data/orders";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Order, OrderStatus } from "@/types";

interface OrderState {
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "createdAt" | "status">) => void;
  updateStatus: (id: string, status: OrderStatus) => void;
  reset: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: INITIAL_ORDERS,
      addOrder: (input) =>
        set((state) => ({
          orders: [
            {
              ...input,
              id: `ORD-${String(Date.now()).slice(-4)}`,
              status: "pending",
              createdAt: new Date().toISOString(),
            },
            ...state.orders,
          ],
        })),
      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id ? { ...o, status } : o
          ),
        })),
      reset: () => set({ orders: INITIAL_ORDERS }),
    }),
    { name: STORAGE_KEYS.orders }
  )
);
