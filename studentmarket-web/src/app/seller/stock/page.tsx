"use client";

import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import { formatRupiah } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerStockPage() {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const { products, updateStock } = useProductStore();

  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");
  const storeProducts = store
    ? products.filter((p) => p.sellerId === store.id)
    : [];

  const handleSetStock = (id: string, nextValue: number) => {
    const safe = Math.max(0, nextValue);
    updateStock(id, safe);
    toast.success(`Stock updated to ${safe}.`);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#626262]">
        Manage stock safely. Negative values are blocked and zero stock
        automatically marks a product unavailable.
      </p>

      <div className="space-y-3">
        {storeProducts.map((product) => {
          const isOut = product.stock === 0;
          const isLow = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;
          return (
            <Card
              key={product.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#252525]">
                  {product.name}
                </p>
                <p className="text-xs text-[#626262]">
                  {formatRupiah(product.price)} • {product.category}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {isOut ? (
                    <Badge className="bg-[#FCECEC] text-[#D94A4A]">
                      Out of Stock
                    </Badge>
                  ) : isLow ? (
                    <Badge className="bg-[#FFF4E0] text-[#B86F0C]">
                      Low Stock
                    </Badge>
                  ) : (
                    <Badge className="bg-[#E9F6EF] text-[#2E9B65]">
                      Healthy Stock
                    </Badge>
                  )}
                  <Badge className="bg-[#FFF8F3] text-[#626262]">
                    {product.isAvailable ? "Visible to Buyers" : "Hidden"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Decrease stock"
                  disabled={product.stock <= 0}
                  onClick={() => handleSetStock(product.id, product.stock - 1)}
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Input
                  type="number"
                  min={0}
                  aria-label={`Stock for ${product.name}`}
                  value={product.stock}
                  onChange={(e) =>
                    updateStock(product.id, Math.max(0, Number(e.target.value) || 0))
                  }
                  className="h-10 w-20 text-center font-semibold"
                />
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Increase stock"
                  onClick={() => handleSetStock(product.id, product.stock + 1)}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
