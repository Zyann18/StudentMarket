"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MapPin, MessageSquare, Star, Store } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/shared/common-blocks";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";
import { useProductStore } from "@/stores/product-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const products = useProductStore((s) => s.products);
  const ensureConversation = useChatStore((s) => s.ensureConversation);

  const seller = sellers.find((s) => s.id === params.id);
  if (!seller) {
    return (
      <EmptyState
        icon={Store}
        title="Seller store not found"
        message="This store does not exist in the current local demo state."
        actionLabel="Back to Explore"
        onAction={() => router.push("/buyer/explore")}
      />
    );
  }

  const listings = products.filter((p) => p.sellerId === seller.id);

  const startChat = () => {
    if (!user) return;
    const conv = ensureConversation({
      buyerUserId: user.id,
      buyerName: user.name,
      sellerId: seller.id,
      storeName: seller.name,
      productName: listings[0]?.name ?? "General store inquiry",
    });
    router.push(`/buyer/chat?conv=${encodeURIComponent(conv.id)}`);
  };

  return (
    <div className="space-y-6">
      <Link
        href="/buyer/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C24F0E] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Explore
      </Link>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold"
              style={{
                backgroundColor: `${seller.accentColor}20`,
                color: seller.accentColor,
              }}
            >
              {getInitials(seller.name)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-heading text-2xl font-semibold text-[#252525]">
                  {seller.name}
                </h2>
                <VerificationBadge status={seller.verificationStatus} />
              </div>
              <p className="mt-0.5 text-sm text-[#626262]">
                {seller.ownerName} • {seller.categoryFocus}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-[#252525]">
                {seller.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#626262]">
                <span className="inline-flex items-center gap-1">
                  <Star
                    className="h-3.5 w-3.5 fill-[#B86F0C] text-[#B86F0C]"
                    aria-hidden="true"
                  />
                  {seller.rating > 0
                    ? `${seller.rating.toFixed(1)} rating`
                    : "No ratings yet"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {seller.pickupLocation}
                </span>
              </div>
            </div>
          </div>

          <Button onClick={startChat}>
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Chat Seller
          </Button>
        </div>
      </Card>

      <section className="space-y-3">
        <h3 className="font-heading text-lg font-semibold text-[#252525]">
          Product Listings ({listings.length})
        </h3>
        {listings.length === 0 ? (
          <EmptyState
            icon={Store}
            title="No listings yet"
            message="This seller has not added any products in the demo store."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {listings.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                seller={seller}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
