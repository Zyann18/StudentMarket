"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, Upload } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerStore } from "@/stores/seller-store";
import type { ProductCategory } from "@/types";

export default function SellerRegistrationPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const submitApplication = useSellerStore((s) => s.submitApplication);

  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryFocus, setCategoryFocus] =
    useState<ProductCategory>("Electronics");
  const [contactPhone, setContactPhone] = useState(user?.phone ?? "");
  const [pickupLocation, setPickupLocation] = useState("");
  const [storeImagePreview, setStoreImagePreview] = useState<string>("");
  const [docName, setDocName] = useState("Student-ID-KTM-Demo-Preview.pdf");

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setStoreImagePreview(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const handleDocPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setDocName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login first.");
      router.push("/login");
      return;
    }
    if (!storeName.trim() || !description.trim() || !pickupLocation.trim()) {
      toast.error("Please fill in all required store fields.");
      return;
    }
    submitApplication({
      id: `store_app_${Date.now()}`,
      ownerUserId: user.id,
      ownerName: user.name,
      name: storeName.trim(),
      description: description.trim(),
      categoryFocus,
      contactPhone: contactPhone.trim() || user.phone,
      contactEmail: user.email,
      pickupLocation: pickupLocation.trim(),
      verificationStatus: "pending",
      rating: 0,
      completedOrders: 0,
      submittedAt: new Date().toISOString(),
      accentColor: "#F47721",
      imageUrl: storeImagePreview || undefined,
      documentNames: [docName],
      verificationHistory: [
        {
          date: new Date().toISOString(),
          action: "Submitted",
          note: "Submitted by buyer via Seller Registration demo form.",
        },
      ],
    });
    toast.success("Application submitted with status Pending.");
    router.push("/buyer/profile");
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3] px-4 py-8">
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <Link
            href="/buyer/profile"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C24F0E] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Profile
          </Link>
        </div>

        <Card className="p-6 sm:p-8">
          <h1 className="font-heading text-2xl font-semibold text-[#252525]">
            Seller Registration
          </h1>
          <p className="mt-1 text-sm text-[#626262]">
            Submit a demo store application. Once submitted, it appears in the
            Admin verification queue with status Pending.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="Your campus store name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="categoryFocus">Primary Category</Label>
              <Select
                id="categoryFocus"
                value={categoryFocus}
                onChange={(e) =>
                  setCategoryFocus(e.target.value as ProductCategory)
                }
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Store Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what products you sell to campus students..."
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="phone">Contact Phone</Label>
                <Input
                  id="phone"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="08xx-xxxx-xxxx"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pickup">Campus Pickup Location</Label>
                <Input
                  id="pickup"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="e.g., Lobby Gedung C"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="storeImg">Store Image (Optional Preview)</Label>
                <label className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#E0D6CE] bg-[#FFF8F3] px-3 text-xs text-[#626262] hover:border-[#F47721]">
                  <Upload className="h-4 w-4 text-[#D95D13]" aria-hidden="true" />
                  <span className="truncate">
                    {storeImagePreview ? "Image loaded" : "Choose image file"}
                  </span>
                  <input
                    id="storeImg"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleImagePick}
                  />
                </label>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="docFile">Verification Document (Mock)</Label>
                <label className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#E0D6CE] bg-[#FFF8F3] px-3 text-xs text-[#626262] hover:border-[#F47721]">
                  <FileText
                    className="h-4 w-4 text-[#D95D13]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{docName}</span>
                  <input
                    id="docFile"
                    type="file"
                    className="sr-only"
                    onChange={handleDocPick}
                  />
                </label>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Submit Seller Application
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
