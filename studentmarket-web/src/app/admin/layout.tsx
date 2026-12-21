"use client";

import {
  Flag,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import { RoleShell, type NavItem } from "@/components/navigation/role-shell";
import { useReportStore } from "@/stores/report-store";
import { useSellerStore } from "@/stores/seller-store";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pendingSellers = useSellerStore(
    (s) => s.sellers.filter((x) => x.verificationStatus === "pending").length
  );
  const openReports = useReportStore(
    (s) =>
      s.reports.filter(
        (r) => r.status === "pending" || r.status === "under_review"
      ).length
  );

  const navItems: NavItem[] = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    {
      label: "Sellers",
      href: "/admin/sellers",
      icon: ShieldCheck,
      badge: pendingSellers,
    },
    { label: "Products", href: "/admin/products", icon: Package },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Reports", href: "/admin/reports", icon: Flag, badge: openReports },
  ];

  return (
    <RoleShell requiredRole="admin" roleLabel="Admin" navItems={navItems}>
      {children}
    </RoleShell>
  );
}
