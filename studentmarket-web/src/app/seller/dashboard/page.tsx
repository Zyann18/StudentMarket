"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Package,
} from "lucide-react";
import { StatCard } from "@/components/shared/common-blocks";
import {
  OrderStatusBadge,
  VerificationBadge,
} from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import { formatDate, formatRupiah } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useOrderStore } from "@/stores/order-store";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerDashboardPage() {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const products = useProductStore((s) => s.products);
  const orders = useOrderStore((s) => s.orders);

  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");

  const storeProducts = store
    ? products.filter((p) => p.sellerId === store.id)
    : [];
  const storeOrders = store
    ? orders
        .filter((o) => o.sellerId === store.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : [];

  const activeProducts = storeProducts.filter(
    (p) => p.isAvailable && p.stock > 0
  ).length;
  const totalStock = storeProducts.reduce((sum, p) => sum + p.stock, 0);
  const lowStockCount = storeProducts.filter(
    (p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD
  ).length;
  const incomingOrders = storeOrders.filter(
    (o) => o.status === "pending" || o.status === "accepted" || o.status === "processing"
  ).length;
  const completedRevenue = storeOrders
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + o.unitPrice * o.quantity, 0);

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[#252525]">
            Welcome, {user?.name ?? store?.ownerName}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#626262]">
            <span className="font-medium text-[#252525]">
              {store?.name ?? "Campus Store"}
            </span>
            {store && <VerificationBadge status={store.verificationStatus} />}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/seller/products">
            <Button>Manage Products</Button>
          </Link>
          <Link href="/seller/orders">
            <Button variant="outline">View Orders</Button>
          </Link>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          label="Active Products"
          value={activeProducts}
          helper={`${storeProducts.length} total listings`}
          icon={Package}
          tone="green"
        />
        <StatCard
          label="Total Stock Units"
          value={totalStock}
          helper={`${lowStockCount} low stock items`}
          icon={Boxes}
          tone={lowStockCount > 0 ? "amber" : "blue"}
        />
        <StatCard
          label="Incoming Orders"
          value={incomingOrders}
          helper={`${storeOrders.length} total orders`}
          icon={ClipboardList}
          tone="orange"
        />
        <StatCard
          label="Completed Sales (Mock)"
          value={formatRupiah(completedRevenue)}
          helper="Calculated from completed orders"
          icon={CheckCircle2}
          tone="green"
        />
      </div>

      {lowStockCount > 0 && (
        <Card className="flex flex-wrap items-center justify-between gap-3 border-[#B86F0C]/30 bg-[#FFF4E0] p-4">
          <div className="flex items-center gap-2.5 text-sm text-[#252525]">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-[#B86F0C]"
              aria-hidden="true"
            />
            <span>
              <strong>{lowStockCount}</strong> product(s) are at or below{" "}
              {LOW_STOCK_THRESHOLD} units in stock.
            </span>
          </div>
          <Link href="/seller/stock">
            <Button size="sm" variant="outline">
              Update Stock
            </Button>
          </Link>
        </Card>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            Recent Order Activity
          </h3>
          <Link
            href="/seller/orders"
            className="text-sm font-medium text-[#C24F0E] hover:underline"
          >
            See all orders
          </Link>
        </div>

        <div className="space-y-2.5">
          {storeOrders.slice(0, 5).map((order) => (
            <Card
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#252525]">
                  {order.id} • {order.productName}
                </p>
                <p className="text-xs text-[#626262]">
                  {order.buyerName} • {order.quantity}x •{" "}
                  {formatRupiah(order.unitPrice * order.quantity)} •{" "}
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <OrderStatusBadge status={order.status} />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
