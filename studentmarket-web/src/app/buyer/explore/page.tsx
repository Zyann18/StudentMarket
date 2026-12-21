"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SearchX } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/shared/common-blocks";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

function ExploreContent() {
  const searchParams = useSearchParams();
  const products = useProductStore((s) => s.products);
  const sellers = useSellerStore((s) => s.sellers);

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(
    searchParams.get("category") ?? "All"
  );
  const [maxPrice, setMaxPrice] = useState("all");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (category !== "All" && p.category !== category) return false;
      if (availableOnly && (!p.isAvailable || p.stock <= 0)) return false;
      if (maxPrice !== "all" && p.price > Number(maxPrice)) return false;
      return true;
    });

    if (sortBy === "newest") {
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else if (sortBy === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, query, category, maxPrice, availableOnly, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setMaxPrice("all");
    setAvailableOnly(false);
    setSortBy("newest");
  };

  return (
    <div className="space-y-5">
      <Card className="space-y-4 p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, category, or keyword..."
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...PRODUCT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "border-[#D95D13] bg-[#FFF0E5] text-[#C24F0E]"
                  : "border-[#E0D6CE] bg-white text-[#252525] hover:bg-[#FFF8F3]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            aria-label="Filter by price range"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option value="all">Any price</option>
            <option value="50000">Up to Rp50.000</option>
            <option value="100000">Up to Rp100.000</option>
            <option value="200000">Up to Rp200.000</option>
          </Select>

          <Select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </Select>

          <label className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#E0D6CE] bg-white px-3.5 text-sm">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="h-4 w-4 accent-[#D95D13]"
            />
            Available in stock only
          </label>

          <Button variant="outline" onClick={resetFilters}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Filters
          </Button>
        </div>
      </Card>

      <p className="text-xs text-[#626262]">
        Showing {filtered.length} of {products.length} campus listings
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No matching products"
          message="No listings matched your current search term or filter selections."
          actionLabel="Clear Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              seller={sellers.find((s) => s.id === product.sellerId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function BuyerExplorePage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-[#626262]">Loading product catalog...</p>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
