"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SearchX, X } from "lucide-react";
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

  const hasActiveFilters =
    query.trim().length > 0 ||
    category !== "All" ||
    maxPrice !== "all" ||
    availableOnly ||
    sortBy !== "newest";

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setMaxPrice("all");
    setAvailableOnly(false);
    setSortBy("newest");
  };

  return (
    <div className="w-full min-w-0 max-w-full space-y-5">
      <Card className="w-full min-w-0 max-w-full space-y-4 p-4 sm:p-5">
        {/* Search Bar */}
        <div className="relative w-full min-w-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, category, or keyword..."
            aria-label="Search products"
            className="w-full pl-10 pr-10 text-sm"
          />
          {query.length > 0 && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#777777] transition-colors hover:bg-[#FFF0E5] hover:text-[#C24F0E]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex w-full min-w-0 flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {["All", ...PRODUCT_CATEGORIES].map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#D95D13] bg-[#FFF0E5] font-semibold text-[#C24F0E]"
                    : "border-[#E0D6CE] bg-white text-[#252525] hover:border-[#F47721]/60 hover:bg-[#FFF8F3]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Filter Controls */}
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative z-10 w-full min-w-0">
            <Select
              aria-label="Filter by max price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="h-11 w-full"
            >
              <option value="all">Max Price: Any</option>
              <option value="50000">Up to Rp50.000</option>
              <option value="100000">Up to Rp100.000</option>
              <option value="200000">Up to Rp200.000</option>
            </Select>
          </div>

          <div className="relative z-10 w-full min-w-0">
            <Select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 w-full"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </Select>
          </div>

          <label className="flex min-h-[44px] w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border border-[#E0D6CE] bg-white px-3.5 py-2 text-sm text-[#252525] transition-colors hover:border-[#F47721]/60">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="h-4 w-4 shrink-0 accent-[#D95D13]"
            />
            <span className="truncate">In Stock Only</span>
          </label>

          <Button
            type="button"
            variant="secondary"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="h-11 w-full min-w-0"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reset</span>
          </Button>
        </div>
      </Card>

      <div className="flex min-w-0 items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#626262]">
          Showing <span className="font-semibold text-[#252525]">{filtered.length}</span> of{" "}
          <span className="font-semibold text-[#252525]">{products.length}</span> campus listings
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No matching products"
          message="No listings matched your current search term or filter selections."
          actionLabel="Clear Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 min-[340px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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
