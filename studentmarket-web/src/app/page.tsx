"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { roleHomeRoute } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";

export default function HomePage() {
  const router = useRouter();
  const { user, role, hydrated } = useAuthStore();

  useEffect(() => {
    if (!hydrated) return;
    if (user && role) {
      router.replace(roleHomeRoute(role));
    } else {
      router.replace("/login");
    }
  }, [hydrated, user, role, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8F3] px-4">
      <BrandLogo showTagline />
      <p className="mt-4 text-sm text-[#626262]">
        Redirecting to your StudentMarket workspace...
      </p>
    </div>
  );
}
