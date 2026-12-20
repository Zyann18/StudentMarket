"use client";

import Link from "next/link";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerStore } from "@/stores/seller-store";

export default function SellerRegistrationStatusPage() {
  const user = useAuthStore((s) => s.user);
  const sellers = useSellerStore((s) => s.sellers);
  const store =
    sellers.find((s) => s.ownerUserId === user?.id) ??
    sellers.find((s) => s.id === "store_kopi_kantin");

  return (
    <Card className="mx-auto max-w-2xl space-y-4 p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-xl font-semibold text-[#252525]">
          Verification Status
        </h2>
        {store && <VerificationBadge status={store.verificationStatus} />}
      </div>
      {store ? (
        <>
          <p className="text-sm text-[#626262]">
            Store: <strong className="text-[#252525]">{store.name}</strong> •
            Submitted {formatDate(store.submittedAt)}
          </p>
          <div className="space-y-2 border-t border-[#EEEEEE] pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#626262]">
              Verification History
            </p>
            {store.verificationHistory.map((h, i) => (
              <div
                key={`${h.date}-${i}`}
                className="rounded-xl bg-[#FFF8F3] p-3 text-sm"
              >
                <p className="font-medium text-[#252525]">
                  {h.action} ({formatDate(h.date)})
                </p>
                <p className="text-xs text-[#626262]">{h.note}</p>
              </div>
            ))}
          </div>
          <Link href="/seller/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </>
      ) : (
        <Link href="/seller-registration">
          <Button>Submit Seller Application</Button>
        </Link>
      )}
    </Card>
  );
}
