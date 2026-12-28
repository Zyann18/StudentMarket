"use client";

import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Coffee,
  Laptop,
  Package,
  PenTool,
  Shirt,
  Star,
  Watch,
} from "lucide-react";
import { Badge } from "@/components/ui/card";
import { formatRupiah } from "@/lib/utils";
import type { Product, ProductCategory, SellerStore } from "@/types";

export function CategoryIcon({
  category,
  className = "h-8 w-8",
}: {
  category: ProductCategory;
  className?: string;
}) {
  switch (category) {
    case "Electronics":
      return <Laptop className={className} aria-hidden="true" />;
    case "Fashion":
      return <Shirt className={className} aria-hidden="true" />;
    case "Books":
      return <BookOpen className={className} aria-hidden="true" />;
    case "Stationery":
      return <PenTool className={className} aria-hidden="true" />;
    case "Food & Drinks":
      return <Coffee className={className} aria-hidden="true" />;
    case "Accessories":
      return <Watch className={className} aria-hidden="true" />;
    default:
      return <Package className={className} aria-hidden="true" />;
  }
}

export function ProductCard({
  product,
  seller,
}: {
  product: Product;
  seller?: SellerStore;
}) {
  const inStock = product.isAvailable && product.stock > 0;
  const lowStock = inStock && product.stock <= 5;

  return (
    <Link
      href={`/buyer/products/${product.id}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EEEEEE] bg-white transition-colors hover:border-[#F47721]/60"
    >
      <div
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: `${product.accentColor}16` }}
      >
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl border bg-white/90"
            style={{
              borderColor: `${product.accentColor}38`,
              color: product.accentColor,
            }}
          >
            <CategoryIcon category={product.category} className="h-8 w-8" />
          </div>
        )}
        {product.condition !== "New" && (
          <Badge className="absolute left-2 top-2 max-w-[calc(100%-16px)] truncate border border-[#EEEEEE] bg-white/95 text-[#252525] sm:left-2.5 sm:top-2.5">
            {product.condition}
          </Badge>
        )}
        {!inStock ? (
          <Badge className="absolute right-2 top-2 max-w-[calc(100%-16px)] truncate bg-[#FCECEC] text-[#D94A4A] sm:right-2.5 sm:top-2.5">
            Out of Stock
          </Badge>
        ) : lowStock ? (
          <Badge className="absolute right-2 top-2 max-w-[calc(100%-16px)] truncate bg-[#FFF4E0] text-[#B86F0C] sm:right-2.5 sm:top-2.5">
            {product.stock} left
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#252525] group-hover:text-[#C24F0E]">
          {product.name}
        </p>
        <p className="mt-1.5 text-sm font-bold text-[#C24F0E]">
          {formatRupiah(product.price)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs text-[#626262]">
          <span className="inline-flex min-w-0 items-center gap-1">
            {seller?.verificationStatus === "approved" && (
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#2E9B65]"
                aria-hidden="true"
              />
            )}
            <span className="truncate">{seller?.name ?? "Campus Seller"}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-medium text-[#252525]">
            <Star
              className="h-3.5 w-3.5 fill-[#B86F0C] text-[#B86F0C]"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
