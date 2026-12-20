"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Store } from "lucide-react";
import { DemoRoleSwitcher } from "@/components/demo/demo-role-switcher";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerStore } from "@/stores/seller-store";

export default function BuyerProfilePage() {
  const router = useRouter();
  const { user, openSellerDashboardForUser } = useAuthStore();
  const sellers = useSellerStore((s) => s.sellers);

  const ownApplication = sellers.find((s) => s.ownerUserId === user?.id);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0E5] text-lg font-semibold text-[#C24F0E]">
            {getInitials(user?.name ?? "Student")}
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#252525]">
              {user?.name}
            </h2>
            <p className="text-sm text-[#626262]">{user?.email}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 border-t border-[#EEEEEE] pt-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#626262]">Student ID</p>
            <p className="font-medium text-[#252525]">{user?.studentId}</p>
          </div>
          <div>
            <p className="text-xs text-[#626262]">Study Program</p>
            <p className="font-medium text-[#252525]">{user?.studyProgram}</p>
          </div>
          <div>
            <p className="text-xs text-[#626262]">Faculty</p>
            <p className="font-medium text-[#252525]">{user?.faculty}</p>
          </div>
          <div>
            <p className="text-xs text-[#626262]">Phone</p>
            <p className="font-medium text-[#252525]">{user?.phone}</p>
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-[#252525]">
            Seller Application
          </h3>
          {ownApplication && (
            <VerificationBadge status={ownApplication.verificationStatus} />
          )}
        </div>

        {!ownApplication ? (
          <div className="mt-2 space-y-3">
            <p className="text-sm text-[#626262]">
              Apply to open your own campus store. Once submitted, your
              application appears in the Admin verification queue.
            </p>
            <Link href="/seller-registration">
              <Button>
                <Store className="h-4 w-4" aria-hidden="true" />
                Register as Seller
              </Button>
            </Link>
          </div>
        ) : ownApplication.verificationStatus === "pending" ? (
          <p className="mt-2 text-sm text-[#626262]">
            Your store application for <strong>{ownApplication.name}</strong> is
            pending review. Switch to the Admin role to approve or reject it.
          </p>
        ) : ownApplication.verificationStatus === "approved" ? (
          <div className="mt-2 space-y-3">
            <p className="text-sm text-[#2E9B65]">
              Your store <strong>{ownApplication.name}</strong> is approved! You
              can now open the Seller Dashboard.
            </p>
            <Button
              onClick={() => {
                openSellerDashboardForUser();
                router.push("/seller/dashboard");
              }}
            >
              Open Seller Dashboard
            </Button>
          </div>
        ) : (
          <div className="mt-2 space-y-3">
            <p className="text-sm text-[#D94A4A]">
              Application for <strong>{ownApplication.name}</strong> was
              rejected. Reason:{" "}
              {ownApplication.rejectionReason ?? "Not specified."}
            </p>
            <Link href="/seller-registration">
              <Button variant="outline">Resubmit Application</Button>
            </Link>
          </div>
        )}
      </Card>

      <DemoRoleSwitcher />
    </div>
  );
}
