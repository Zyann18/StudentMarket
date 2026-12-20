"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard, CategoryIcon } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

export default function BuyerDashboardPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const products = useProductStore((s) => s.products);
  const sellers = useSellerStore((s) => s.sellers);
  const [query, setQuery] = useState("");

  const findSeller = (sellerId: string) =>
    sellers.find((s) => s.id === sellerId);

  const featured = products.filter((p) => p.isFeatured).slice(0, 4);
  const recent = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);
  const recommended = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const qs = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    router.push(`/buyer/explore${qs}`);
  };

  return (
    <div className="space-y-8">
      <Card className="p-5 sm:p-7">
        <h2 className="font-heading text-2xl font-semibold text-[#252525]">
          Hello, {user?.name ?? "Student"}
        </h2>
        <p className="mt-1 text-sm text-[#626262]">
          Browse verified student stores across {user?.faculty ?? "your campus"}.
        </p>

        <form onSubmit={handleSearch} className="mt-5 flex gap-2.5">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#777777]"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search calculator, textbook, hoodie, iced coffee..."
              className="pl-10"
            />
          </div>
          <Button type="submit">Search</Button>
        </form>
      </Card>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            Categories
          </h3>
          <Link
            href="/buyer/explore"
            className="text-sm font-medium text-[#C24F0E] hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/buyer/explore?category=${encodeURIComponent(category)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E0D6CE] bg-white px-3.5 py-2 text-xs font-medium text-[#252525] transition-colors hover:border-[#F47721] hover:bg-[#FFF0E5] hover:text-[#C24F0E]"
            >
              <CategoryIcon category={category} className="h-4 w-4 text-[#D95D13]" />
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-[#252525]">
              Featured Products
            </h3>
            <p className="text-xs text-[#626262]">
              Highlighted listings from campus sellers
            </p>
          </div>
          <Link
            href="/buyer/explore"
            className="text-sm font-medium text-[#C24F0E] hover:underline"
          >
            Explore
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              seller={findSeller(product.sellerId)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            Recently Added
          </h3>
          <p className="text-xs text-[#626262]">
            Fresh items posted by fellow students
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {recent.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              seller={findSeller(product.sellerId)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            Recommended for You
          </h3>
          <p className="text-xs text-[#626262]">
            Highest rated items in local mock reviews
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {recommended.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              seller={findSeller(product.sellerId)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
