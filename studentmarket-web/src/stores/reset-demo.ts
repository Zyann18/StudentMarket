import { useChatStore } from "./chat-store";
import { useOrderStore } from "./order-store";
import { useProductStore } from "./product-store";
import { useReportStore } from "./report-store";
import { useReviewStore } from "./review-store";
import { useSellerStore } from "./seller-store";
import { useUserStore } from "./user-store";

export function resetAllDemoData(): void {
  useUserStore.getState().reset();
  useSellerStore.getState().reset();
  useProductStore.getState().reset();
  useOrderStore.getState().reset();
  useChatStore.getState().reset();
  useReviewStore.getState().reset();
  useReportStore.getState().reset();
}
