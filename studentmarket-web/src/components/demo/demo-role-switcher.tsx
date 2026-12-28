"use client";

import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { roleHomeRoute } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";
import { resetAllDemoData } from "@/stores/reset-demo";
import type { UserRole } from "@/types";

export function DemoRoleSwitcher({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const { role, demoMode, switchDemoRole } = useAuthStore();

  if (!demoMode || !role) return null;

  const handleChange = (nextRole: UserRole) => {
    if (nextRole === role) return;
    switchDemoRole(nextRole);
    toast.success(`Switched demo view to ${nextRole.toUpperCase()}`);
    router.push(roleHomeRoute(nextRole));
  };

  if (compact) {
    return (
      <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2">
        <span className="hidden rounded-md bg-[#FFF0E5] px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#C24F0E] sm:inline-flex">
          Demo Mode
        </span>
        <Select
          aria-label="Switch demo role"
          value={role}
          onChange={(e) => handleChange(e.target.value as UserRole)}
          className="h-9 w-[92px] min-w-0 rounded-lg px-2 py-1 text-xs font-medium sm:w-[112px] sm:px-2.5"
        >
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </Select>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E0D6CE] bg-[#FFF8F3] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-[#252525]">
            Switch Demo Role
          </p>
          <p className="text-xs text-[#626262]">
            Prototype presentation helper only. Changes the active mock session.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            resetAllDemoData();
            toast.success("All local demo data has been restored.");
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Demo Data
        </Button>
      </div>
      <div className="mt-3">
        <Select
          aria-label="Switch demo role"
          value={role}
          onChange={(e) => handleChange(e.target.value as UserRole)}
        >
          <option value="buyer">Buyer (Nadia Pratama)</option>
          <option value="seller">Seller (Raka Wijaya)</option>
          <option value="admin">Admin (Dina Kartika)</option>
        </Select>
      </div>
    </div>
  );
}
