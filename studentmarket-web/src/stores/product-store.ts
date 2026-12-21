"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_PRODUCTS } from "@/data/products";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Product } from "@/types";

interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, newStock: number) => void;
  applyReviewStats: (productId: string, avgRating: number, count: number) => void;
  reset: () => void;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: INITIAL_PRODUCTS,
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id !== id) return p;
            const nextStock = patch.stock !== undefined ? Math.max(0, patch.stock) : p.stock;
            const nextAvailable =
              nextStock === 0
                ? false
                : patch.isAvailable !== undefined
                  ? patch.isAvailable
                  : p.isAvailable;
            return { ...p, ...patch, stock: nextStock, isAvailable: nextAvailable };
          }),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      updateStock: (id, newStock) =>
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id !== id) return p;
            const safe = Math.max(0, newStock);
            return {
              ...p,
              stock: safe,
              isAvailable: safe > 0 ? p.isAvailable : false,
            };
          }),
        })),
      applyReviewStats: (productId, avgRating, count) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? { ...p, rating: Number(avgRating.toFixed(1)), reviewCount: count }
              : p
          ),
        })),
      reset: () => set({ products: INITIAL_PRODUCTS }),
    }),
    { name: STORAGE_KEYS.products }
  )
);
