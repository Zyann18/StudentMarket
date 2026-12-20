"use client";

import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CheckCircle2,
  Clock3,
  Flag,
  Package,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";
import { DemoRoleSwitcher } from "@/components/demo/demo-role-switcher";
import { StatCard } from "@/components/shared/common-blocks";
import {
  ReportStatusBadge,
  VerificationBadge,
} from "@/components/shared/status-badge";
import { Card } from "@/components/ui/card";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { useProductStore } from "@/stores/product-store";
import { useReportStore } from "@/stores/report-store";
import { useSellerStore } from "@/stores/seller-store";
import { useUserStore } from "@/stores/user-store";

export default function AdminDashboardPage() {
  const users = useUserStore((s) => s.users);
  const sellers = useSellerStore((s) => s.sellers);
  const products = useProductStore((s) => s.products);
  const reports = useReportStore((s) => s.reports);

  const buyersCount = users.filter((u) => u.role === "buyer").length;
  const sellersCount = users.filter((u) => u.role === "seller").length;
  const verifiedSellers = sellers.filter(
    (s) => s.verificationStatus === "approved"
  ).length;
  const pendingSellers = sellers.filter(
    (s) => s.verificationStatus === "pending"
  );
  const activeProducts = products.filter(
    (p) => p.isAvailable && p.stock > 0
  ).length;
  const openReports = reports.filter(
    (r) => r.status === "pending" || r.status === "under_review"
  );

  const categoryData = PRODUCT_CATEGORIES.map((category) => ({
    name: category.replace("Food & Drinks", "Food"),
    count: products.filter((p) => p.category === category).length,
  }));

  const reportData = [
    {
      name: "Pending",
      value: reports.filter((r) => r.status === "pending").length,
      color: "#B86F0C",
    },
    {
      name: "Review",
      value: reports.filter((r) => r.status === "under_review").length,
      color: "#2C6EB2",
    },
    {
      name: "Resolved",
      value: reports.filter((r) => r.status === "resolved").length,
      color: "#2E9B65",
    },
    {
      name: "Rejected",
      value: reports.filter((r) => r.status === "rejected").length,
      color: "#D94A4A",
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-[#252525]">
          Campus Marketplace Overview
        </h2>
        <p className="text-sm text-[#626262]">
          Every metric below is calculated live from the shared Zustand stores.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Users"
          value={users.length}
          helper={`${buyersCount} buyers • ${sellersCount} sellers`}
          icon={Users}
          tone="blue"
        />
        <StatCard
          label="Verified Sellers"
          value={verifiedSellers}
          helper={`${sellers.length} total stores`}
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Pending Applications"
          value={pendingSellers.length}
          helper="Needs verification review"
          icon={Clock3}
          tone="amber"
        />
        <StatCard
          label="Active Products"
          value={activeProducts}
          helper={`${products.length} total listings`}
          icon={Package}
          tone="orange"
        />
        <StatCard
          label="Total Buyers"
          value={buyersCount}
          icon={ShoppingBag}
          tone="blue"
        />
        <StatCard
          label="Total Sellers"
          value={sellersCount}
          icon={Store}
          tone="orange"
        />
        <StatCard
          label="Total Reports"
          value={reports.length}
          helper={`${openReports.length} open`}
          icon={Flag}
          tone="red"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-7">
          <h3 className="font-heading text-base font-semibold text-[#252525]">
            Products by Category
          </h3>
          <p className="mb-4 text-xs text-[#626262]">
            Distribution of current listings in the campus catalog
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEE" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#626262" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#626262" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#F47721" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 lg:col-span-5">
          <h3 className="font-heading text-base font-semibold text-[#252525]">
            Reports by Status
          </h3>
          <p className="mb-4 text-xs text-[#626262]">
            Current moderation queue breakdown
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reportData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {reportData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-semibold text-[#252525]">
              Pending Seller Applications
            </h3>
            <Link
              href="/admin/sellers"
              className="text-xs font-medium text-[#C24F0E] hover:underline"
            >
              Manage all
            </Link>
          </div>
          {pendingSellers.length === 0 ? (
            <p className="text-sm text-[#626262]">
              All seller applications have been reviewed.
            </p>
          ) : (
            pendingSellers.map((seller) => (
              <div
                key={seller.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF8F3] p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#252525]">
                    {seller.name}
                  </p>
                  <p className="text-xs text-[#626262]">
                    {seller.ownerName} • {seller.categoryFocus}
                  </p>
                </div>
                <VerificationBadge status={seller.verificationStatus} />
              </div>
            ))
          )}
        </Card>

        <Card className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-semibold text-[#252525]">
              Open Reports
            </h3>
            <Link
              href="/admin/reports"
              className="text-xs font-medium text-[#C24F0E] hover:underline"
            >
              Review queue
            </Link>
          </div>
          {openReports.length === 0 ? (
            <p className="text-sm text-[#626262]">
              No pending or under-review reports right now.
            </p>
          ) : (
            openReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF8F3] p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#252525]">
                    {report.id} • {report.productName}
                  </p>
                  <p className="text-xs text-[#626262]">{report.reason}</p>
                </div>
                <ReportStatusBadge status={report.status} />
              </div>
            ))
          )}
        </Card>
      </div>

      <DemoRoleSwitcher />
    </div>
  );
}
