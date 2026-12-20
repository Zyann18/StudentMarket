import type { UserRole } from "@/types";

export const APP_NAME = "StudentMarket";
export const APP_TAGLINE = "Your Campus, Your Marketplace.";
export const LOW_STOCK_THRESHOLD = 5;

export function roleHomeRoute(role: UserRole): string {
  if (role === "buyer") return "/buyer/dashboard";
  if (role === "seller") return "/seller/dashboard";
  return "/admin/dashboard";
}

export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Books",
  "Stationery",
  "Food & Drinks",
  "Accessories",
  "Other",
] as const;

export const STORAGE_KEYS = {
  auth: "studentmarket_auth_v1",
  products: "studentmarket_products_v1",
  sellers: "studentmarket_sellers_v1",
  orders: "studentmarket_orders_v1",
  chat: "studentmarket_chat_v1",
  reviews: "studentmarket_reviews_v1",
  reports: "studentmarket_reports_v1",
  users: "studentmarket_users_v1",
};
