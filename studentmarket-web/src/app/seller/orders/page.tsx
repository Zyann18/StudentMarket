"use client";

import { useState } from "react";
import { ClipboardList } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/common-blocks";
import { OrderStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate, formatRupiah } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useOrderStore } from "@/stores/order-store";
import { useSellerStore } from "@/stores/seller-store";
import type { OrderStatus } from "@/types";

const STATUS_OPTIONS: Array<"all" | OrderStatus> = [
  "all",
  "pending",
  "accepted",
  "processing",
  "completed",
  "cancelled",
];

function nextOrderStatus(current: OrderStatus): { status: OrderStatus; label: string } | null {
  if (current === "pending") return { status: "accepted", label: "Accept Order" };
  if (current === "accepted") return { status: "processing", label: "Start Processing" };
  if (current === "processing") return { status: "completed", label: "Mark Completed" };
  return null;
}

export default function SellerOrdersPage() {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const { orders, updateStatus } = useOrderStore();
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");
  const storeOrders = store
    ? orders
        .filter((o) => o.sellerId === store.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : [];

  const filtered =
    filter === "all"
      ? storeOrders
      : storeOrders.filter((o) => o.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === opt
                ? "border-[#D95D13] bg-[#FFF0E5] text-[#C24F0E]"
                : "border-[#E0D6CE] bg-white text-[#252525] hover:bg-[#FFF8F3]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No orders in this status"
          message="Select All to view every incoming and completed mock order."
          actionLabel="Show All Orders"
          onAction={() => setFilter("all")}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const next = nextOrderStatus(order.status);
            const canCancel =
              order.status === "pending" || order.status === "accepted";
            return (
              <Card key={order.id} className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#252525]">
                      {order.id} • {order.productName}
                    </p>
                    <p className="text-xs text-[#626262]">
                      Buyer: {order.buyerName} • {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                <p className="text-sm text-[#252525]">
                  Quantity: <strong>{order.quantity}</strong> • Total:{" "}
                  <strong className="text-[#C24F0E]">
                    {formatRupiah(order.unitPrice * order.quantity)}
                  </strong>
                </p>
                <p className="text-xs text-[#626262]">
                  Pickup note: {order.pickupNote}
                </p>

                {(next || canCancel) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {next && (
                      <Button
                        size="sm"
                        onClick={() => {
                          updateStatus(order.id, next.status);
                          toast.success(`${order.id} updated to ${next.status}.`);
                        }}
                      >
                        {next.label}
                      </Button>
                    )}
                    {canCancel && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          updateStatus(order.id, "cancelled");
                          toast.info(`${order.id} marked as cancelled.`);
                        }}
                      >
                        Cancel Order
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
