"use client";

import { useState } from "react";
import { Package, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/common-blocks";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { formatRupiah } from "@/lib/utils";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useProductStore();
  const sellers = useSellerStore((s) => s.sellers);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = products.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (query.trim() && !p.name.toLowerCase().includes(query.trim().toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Monitor products by name..."
            className="pl-10"
          />
        </div>
        <Select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-48"
        >
          <option value="All">All categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products found"
          message="Clear filters to inspect all marketplace listings."
          actionLabel="Reset Filters"
          onAction={() => {
            setQuery("");
            setCategory("All");
          }}
        />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#EEEEEE] bg-[#FFF8F3] text-xs uppercase text-[#626262]">
              <tr>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Store</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Stock</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEEEEE]">
              {filtered.map((product) => {
                const seller = sellers.find((s) => s.id === product.sellerId);
                const active = product.isAvailable && product.stock > 0;
                return (
                  <tr key={product.id} className="hover:bg-[#FFF8F3]/60">
                    <td className="px-4 py-3 font-medium text-[#252525]">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-[#626262]">
                      {seller?.name ?? "Unknown"}
                    </td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3 font-semibold text-[#C24F0E]">
                      {formatRupiah(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        className={
                          active
                            ? "bg-[#E9F6EF] text-[#2E9B65]"
                            : "bg-[#FCECEC] text-[#D94A4A]"
                        }
                      >
                        {active ? `${product.stock} in stock` : "Unavailable"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          deleteProduct(product.id);
                          toast.success(`Removed "${product.name}".`);
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
