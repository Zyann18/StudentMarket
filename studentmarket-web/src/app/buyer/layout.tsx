"use client";

import { Home, MessageSquare, Search, User } from "lucide-react";
import { RoleShell, type NavItem } from "@/components/navigation/role-shell";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";

export default function BuyerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);
  const conversations = useChatStore((s) => s.conversations);
  const unread = conversations
    .filter((c) => !user || c.buyerUserId === user.id)
    .reduce((sum, c) => sum + c.unreadCount, 0);

  const navItems: NavItem[] = [
    { label: "Home", href: "/buyer/dashboard", icon: Home },
    { label: "Explore", href: "/buyer/explore", icon: Search },
    {
      label: "Chat",
      href: "/buyer/chat",
      icon: MessageSquare,
      badge: unread,
    },
    { label: "Profile", href: "/buyer/profile", icon: User },
  ];

  return (
    <RoleShell requiredRole="buyer" roleLabel="Buyer" navItems={navItems}>
      {children}
    </RoleShell>
  );
}
