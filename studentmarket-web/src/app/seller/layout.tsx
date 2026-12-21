"use client";

import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  MessageSquare,
  Package,
  Store,
} from "lucide-react";
import { RoleShell, type NavItem } from "@/components/navigation/role-shell";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";
import { useOrderStore } from "@/stores/order-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const orders = useOrderStore((s) => s.orders);
  const conversations = useChatStore((s) => s.conversations);

  const activeStore =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");

  const pendingOrders = activeStore
    ? orders.filter(
        (o) => o.sellerId === activeStore.id && o.status === "pending"
      ).length
    : 0;
  const unreadMessages = activeStore
    ? conversations
        .filter((c) => c.sellerId === activeStore.id)
        .reduce((sum, c) => sum + c.unreadCount, 0)
    : 0;

  const navItems: NavItem[] = [
    { label: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
    { label: "Products", href: "/seller/products", icon: Package },
    { label: "Stock", href: "/seller/stock", icon: Boxes },
    {
      label: "Orders",
      href: "/seller/orders",
      icon: ClipboardList,
      badge: pendingOrders,
    },
    {
      label: "Messages",
      href: "/seller/messages",
      icon: MessageSquare,
      badge: unreadMessages,
    },
    { label: "Store", href: "/seller/store", icon: Store },
  ];

  return (
    <RoleShell requiredRole="seller" roleLabel="Seller" navItems={navItems}>
      {children}
    </RoleShell>
  );
}
