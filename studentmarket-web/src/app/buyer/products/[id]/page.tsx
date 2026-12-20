"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Flag,
  MessageSquare,
  PackageX,
  ShoppingBag,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { CategoryIcon } from "@/components/products/product-card";
import { EmptyState } from "@/components/shared/common-blocks";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { formatDate, formatRupiah, getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";
import { useOrderStore } from "@/stores/order-store";
import { useProductStore } from "@/stores/product-store";
import { useReportStore } from "@/stores/report-store";
import { useReviewStore } from "@/stores/review-store";
import { useSellerStore } from "@/stores/seller-store";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const products = useProductStore((s) => s.products);
  const sellers = useSellerStore((s) => s.sellers);
  const reviews = useReviewStore((s) => s.reviews);
  const addReview = useReviewStore((s) => s.addReview);
  const ensureConversation = useChatStore((s) => s.ensureConversation);
  const addOrder = useOrderStore((s) => s.addOrder);
  const addReport = useReportStore((s) => s.addReport);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Incomplete Specification");
  const [reportDesc, setReportDesc] = useState("");

  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Product not found"
        message="This listing may have been removed by a seller or admin."
        actionLabel="Back to Explore"
        onAction={() => router.push("/buyer/explore")}
      />
    );
  }

  const seller = sellers.find((s) => s.id === product.sellerId);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const inStock = product.isAvailable && product.stock > 0;

  const handleChat = () => {
    if (!user || !seller) return;
    const conv = ensureConversation({
      buyerUserId: user.id,
      buyerName: user.name,
      sellerId: seller.id,
      storeName: seller.name,
      productName: product.name,
    });
    router.push(`/buyer/chat?conv=${encodeURIComponent(conv.id)}`);
  };

  const handleOrder = () => {
    if (!user || !seller || !inStock) return;
    addOrder({
      sellerId: seller.id,
      buyerUserId: user.id,
      buyerName: user.name,
      productId: product.id,
      productName: product.name,
      quantity: 1,
      unitPrice: product.price,
      pickupNote: `Pickup at ${seller.pickupLocation}`,
    });
    toast.success("Mock order placed and sent to seller order list.");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!comment.trim()) {
      toast.error("Please enter a review comment first.");
      return;
    }
    addReview({
      productId: product.id,
      userId: user.id,
      userName: user.name,
      rating,
      comment: comment.trim(),
    });
    setComment("");
    setRating(5);
    toast.success("Demo review saved and average rating updated.");
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !seller) return;
    addReport({
      reporterUserId: user.id,
      reporterName: user.name,
      productId: product.id,
      productName: product.name,
      storeName: seller.name,
      reason: reportReason,
      description: reportDesc.trim() || "Submitted for campus admin review.",
    });
    setReportOpen(false);
    setReportDesc("");
    toast.success("Report submitted to Admin report queue.");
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

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="overflow-hidden lg:col-span-5">
          <div
            className="flex aspect-[4/3] w-full items-center justify-center"
            style={{ backgroundColor: `${product.accentColor}16` }}
          >
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-28 w-28 items-center justify-center rounded-3xl border bg-white/90"
                style={{
                  borderColor: `${product.accentColor}38`,
                  color: product.accentColor,
                }}
              >
                <CategoryIcon category={product.category} className="h-14 w-14" />
              </div>
            )}
          </div>
        </Card>

        <Card className="space-y-4 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-[#FFF0E5] text-[#C24F0E]">
              {product.category}
            </Badge>
            <Badge
              className={
                inStock
                  ? "bg-[#E9F6EF] text-[#2E9B65]"
                  : "bg-[#FCECEC] text-[#D94A4A]"
              }
            >
              {inStock ? `In Stock (${product.stock})` : "Out of Stock"}
            </Badge>
            <Badge className="border border-[#EEEEEE] bg-[#FFF8F3] text-[#252525]">
              {product.condition}
            </Badge>
          </div>

          <h2 className="font-heading text-2xl font-semibold text-[#252525]">
            {product.name}
          </h2>
          <p className="text-2xl font-bold text-[#C24F0E]">
            {formatRupiah(product.price)}
          </p>

          <div className="flex items-center gap-1.5 text-sm font-medium text-[#252525]">
            <Star
              className="h-4 w-4 fill-[#B86F0C] text-[#B86F0C]"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)} ({productReviews.length} reviews)
          </div>

          <p className="text-sm leading-relaxed text-[#252525]">
            {product.description}
          </p>

          {seller && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEEEE] bg-[#FFF8F3] p-3.5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: `${seller.accentColor}20`,
                    color: seller.accentColor,
                  }}
                >
                  {getInitials(seller.name)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-[#252525]">
                      {seller.name}
                    </p>
                    <VerificationBadge status={seller.verificationStatus} />
                  </div>
                  <p className="text-xs text-[#626262]">
                    {seller.ownerName} • {seller.pickupLocation}
                  </p>
                </div>
              </div>
              <Link
                href={`/buyer/sellers/${seller.id}`}
                className="text-sm font-medium text-[#C24F0E] hover:underline"
              >
                View Profile
              </Link>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Button onClick={handleOrder} disabled={!inStock}>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Request Demo Order
            </Button>
            <Button variant="outline" onClick={handleChat}>
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Contact Seller
            </Button>
            <Button
              variant="ghost"
              onClick={() => setReportOpen((prev) => !prev)}
            >
              <Flag className="h-4 w-4" aria-hidden="true" />
              Report
            </Button>
          </div>

          {reportOpen && (
            <form
              onSubmit={handleReportSubmit}
              className="space-y-3 rounded-xl border border-[#E0D6CE] bg-[#FFF8F3] p-4"
            >
              <p className="text-sm font-semibold text-[#252525]">
                Report this listing
              </p>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#E0D6CE] bg-white px-3 text-sm"
              >
                <option value="Incomplete Specification">
                  Incomplete Specification
                </option>
                <option value="Incorrect Category">Incorrect Category</option>
                <option value="Out of Stock Availability">
                  Out of Stock Availability
                </option>
                <option value="Inappropriate Content">
                  Inappropriate Content
                </option>
              </select>
              <Textarea
                value={reportDesc}
                onChange={(e) => setReportDesc(e.target.value)}
                placeholder="Describe what campus admin should check..."
              />
              <div className="flex gap-2">
                <Button type="submit" size="sm">
                  Submit Report
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setReportOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>

      {/* Ratings & Reviews */}
      <section className="space-y-4">
        <div>
          <h3 className="font-heading text-xl font-semibold text-[#252525]">
            Ratings & Reviews
          </h3>
          <p className="text-xs text-[#626262]">
            Mock behavior: demo reviews can be submitted without a verified real
            transaction.
          </p>
        </div>

        <Card className="p-5">
          <form onSubmit={handleReviewSubmit} className="space-y-3">
            <div className="flex items-center gap-1">
              <span className="mr-2 text-sm font-medium text-[#252525]">
                Your rating:
              </span>
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={`Rate ${value} stars`}
                  onClick={() => setRating(value)}
                  className="rounded p-1 hover:bg-[#FFF0E5]"
                >
                  <Star
                    className={`h-5 w-5 ${
                      value <= rating
                        ? "fill-[#B86F0C] text-[#B86F0C]"
                        : "text-[#D0C6BE]"
                    }`}
                  />
                </button>
              ))}
            </div>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your campus buyer review..."
            />
            <Button type="submit">Submit Rating</Button>
          </form>
        </Card>

        <div className="space-y-3">
          {productReviews.length === 0 ? (
            <Card className="p-5 text-sm text-[#626262]">
              No reviews yet for this product. Submit the first demo review above.
            </Card>
          ) : (
            productReviews.map((review) => (
              <Card key={review.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#252525]">
                    {review.userName}
                  </p>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= review.rating
                            ? "fill-[#B86F0C] text-[#B86F0C]"
                            : "text-[#D0C6BE]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-sm text-[#252525]">
                  {review.comment}
                </p>
                <p className="mt-1 text-xs text-[#626262]">
                  {formatDate(review.createdAt)}
                </p>
              </Card>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
