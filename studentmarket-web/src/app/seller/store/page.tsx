"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { DemoRoleSwitcher } from "@/components/demo/demo-role-switcher";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerStorePage() {
  const user = useAuthStore((s) => s.user);
  const { sellers, updateStore } = useSellerStore();
  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");

  const [name, setName] = useState(store?.name ?? "");
  const [description, setDescription] = useState(store?.description ?? "");
  const [pickupLocation, setPickupLocation] = useState(
    store?.pickupLocation ?? ""
  );
  const [contactPhone, setContactPhone] = useState(store?.contactPhone ?? "");
  const [contactEmail, setContactEmail] = useState(store?.contactEmail ?? "");
  const [imageUrl, setImageUrl] = useState(store?.imageUrl ?? "");

  if (!store) return null;

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageUrl(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStore(store.id, {
      name: name.trim() || store.name,
      description: description.trim() || store.description,
      pickupLocation: pickupLocation.trim() || store.pickupLocation,
      contactPhone: contactPhone.trim() || store.contactPhone,
      contactEmail: contactEmail.trim() || store.contactEmail,
      imageUrl: imageUrl || undefined,
    });
    toast.success("Store profile saved to localStorage.");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl text-lg font-semibold"
              style={{
                backgroundColor: `${store.accentColor}20`,
                color: store.accentColor,
              }}
            >
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt={store.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                getInitials(store.name)
              )}
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#252525]">
                {store.name}
              </h2>
              <VerificationBadge status={store.verificationStatus} />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E0D6CE] bg-white px-3 py-2 text-xs font-medium hover:bg-[#FFF0E5]">
            <Upload className="h-3.5 w-3.5 text-[#D95D13]" aria-hidden="true" />
            Change Store Image
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleImagePick}
            />
          </label>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="s-name">Store Name</Label>
            <Input
              id="s-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s-desc">Description</Label>
            <Textarea
              id="s-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s-pickup">Pickup Location</Label>
            <Input
              id="s-pickup"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="s-phone">Contact Phone</Label>
              <Input
                id="s-phone"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-email">Contact Email</Label>
              <Input
                id="s-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit">Save Store Profile</Button>
        </form>
      </Card>

      <DemoRoleSwitcher />
    </div>
  );
}
