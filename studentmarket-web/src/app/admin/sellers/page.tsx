"use client";

import { useState } from "react";
import { FileText, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/common-blocks";
import { VerificationBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { formatDate, getInitials } from "@/lib/utils";
import { useSellerStore } from "@/stores/seller-store";
import type { SellerStore, VerificationStatus } from "@/types";

export default function AdminSellersPage() {
  const { sellers, approveSeller, rejectSeller } = useSellerStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | VerificationStatus>(
    "all"
  );
  const [selected, setSelected] = useState<SellerStore | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const filtered = sellers.filter((s) => {
    if (statusFilter !== "all" && s.verificationStatus !== statusFilter) {
      return false;
    }
    const q = query.trim().toLowerCase();
    if (
      q &&
      !s.name.toLowerCase().includes(q) &&
      !s.ownerName.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const activeSeller = selected
    ? sellers.find((s) => s.id === selected.id) ?? null
    : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search store or owner name..."
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "approved", "rejected"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium capitalize ${
                statusFilter === st
                  ? "border-[#D95D13] bg-[#FFF0E5] text-[#C24F0E]"
                  : "border-[#E0D6CE] bg-white text-[#252525]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title="No sellers found"
          message="Try resetting your search or status filter."
          actionLabel="Show All"
          onAction={() => {
            setQuery("");
            setStatusFilter("all");
          }}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {filtered.map((seller) => (
              <Card
                key={seller.id}
                className={`cursor-pointer p-4 transition-colors ${
                  activeSeller?.id === seller.id
                    ? "border-[#D95D13] bg-[#FFF0E5]/40"
                    : "hover:border-[#F47721]/50"
                }`}
                onClick={() => {
                  setSelected(seller);
                  setRejectReason("");
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                      style={{
                        backgroundColor: `${seller.accentColor}20`,
                        color: seller.accentColor,
                      }}
                    >
                      {getInitials(seller.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#252525]">
                        {seller.name}
                      </p>
                      <p className="truncate text-xs text-[#626262]">
                        {seller.ownerName} • {seller.categoryFocus}
                      </p>
                    </div>
                  </div>
                  <VerificationBadge status={seller.verificationStatus} />
                </div>
              </Card>
            ))}
          </div>

          <Card className="h-fit space-y-4 p-5 lg:col-span-5">
            {!activeSeller ? (
              <p className="text-sm text-[#626262]">
                Select a seller from the list to inspect verification documents,
                history, and approve or reject pending applications.
              </p>
            ) : (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-[#252525]">
                      {activeSeller.name}
                    </h3>
                    <p className="text-xs text-[#626262]">
                      {activeSeller.ownerName} • {activeSeller.contactEmail}
                    </p>
                  </div>
                  <VerificationBadge status={activeSeller.verificationStatus} />
                </div>

                <p className="text-sm text-[#252525]">
                  {activeSeller.description}
                </p>

                <div className="space-y-1 text-xs text-[#626262]">
                  <p>Pickup: {activeSeller.pickupLocation}</p>
                  <p>Phone: {activeSeller.contactPhone}</p>
                  <p>Submitted: {formatDate(activeSeller.submittedAt)}</p>
                </div>

                <div className="space-y-2 border-t border-[#EEEEEE] pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#626262]">
                    Documents (Mock Preview)
                  </p>
                  {activeSeller.documentNames.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-2 rounded-lg bg-[#FFF8F3] px-3 py-2 text-xs text-[#252525]"
                    >
                      <FileText
                        className="h-4 w-4 text-[#D95D13]"
                        aria-hidden="true"
                      />
                      {doc}
                    </div>
                  ))}
                </div>

                {activeSeller.rejectionReason && (
                  <p className="rounded-xl bg-[#FCECEC] p-3 text-xs text-[#D94A4A]">
                    Rejection reason: {activeSeller.rejectionReason}
                  </p>
                )}

                {activeSeller.verificationStatus === "pending" && (
                  <div className="space-y-3 border-t border-[#EEEEEE] pt-3">
                    <Textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Enter rejection reason (required only when rejecting)..."
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        onClick={() => {
                          approveSeller(activeSeller.id);
                          toast.success(`${activeSeller.name} approved!`);
                        }}
                      >
                        Approve Seller
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          if (!rejectReason.trim()) {
                            toast.error("Please enter a rejection reason first.");
                            return;
                          }
                          rejectSeller(activeSeller.id, rejectReason);
                          setRejectReason("");
                          toast.info(`${activeSeller.name} marked as rejected.`);
                        }}
                      >
                        Reject Seller
                      </Button>
                    </div>
                  </div>
                )}

                <div className="space-y-2 border-t border-[#EEEEEE] pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#626262]">
                    Verification History
                  </p>
                  {activeSeller.verificationHistory.map((h, i) => (
                    <div key={`${h.date}-${i}`} className="text-xs">
                      <p className="font-semibold text-[#252525]">
                        {h.action} • {formatDate(h.date)}
                      </p>
                      <p className="text-[#626262]">{h.note}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
