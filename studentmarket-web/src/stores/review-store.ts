"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_REVIEWS } from "@/data/reviews";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Review } from "@/types";
import { useProductStore } from "./product-store";

interface ReviewState {
  reviews: Review[];
  addReview: (review: Omit<Review, "id" | "createdAt">) => void;
  reset: () => void;
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set, get) => ({
      reviews: INITIAL_REVIEWS,
      addReview: (input) => {
        const created: Review = {
          ...input,
          id: `rev_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const next = [created, ...get().reviews];
        set({ reviews: next });
        const productReviews = next.filter(
          (r) => r.productId === input.productId
        );
        const avg =
          productReviews.reduce((acc, r) => acc + r.rating, 0) /
          productReviews.length;
        useProductStore
          .getState()
          .applyReviewStats(input.productId, avg, productReviews.length);
      },
      reset: () => set({ reviews: INITIAL_REVIEWS }),
    }),
    { name: STORAGE_KEYS.reviews }
  )
);
