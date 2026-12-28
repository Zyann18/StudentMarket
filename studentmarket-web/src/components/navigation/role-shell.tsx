"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";
import { LogOut, RotateCcw, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/shared/brand-logo";
import { DemoRoleSwitcher } from "@/components/demo/demo-role-switcher";
import { Button } from "@/components/ui/button";
import { cn, getInitials } from "@/lib/utils";
import { roleHomeRoute } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";
import { resetAllDemoData } from "@/stores/reset-demo";
import type { UserRole } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export function RoleShell(props: {
  requiredRole: UserRole;
  roleLabel: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFF8F3]">
          <div className="text-center">
            <BrandLogo className="justify-center" />
            <p className="mt-3 text-sm text-[#626262]">
              Loading {props.roleLabel} workspace...
            </p>
          </div>
        </div>
      }
    >
      <RoleShellInner {...props} />
    </Suspense>
  );
}

function RoleShellInner({
  requiredRole,
  roleLabel,
  navItems,
  children,
}: {
  requiredRole: UserRole;
  roleLabel: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, hydrated, logout } = useAuthStore();

  useEffect(() => {
    if (!hydrated) return;
    if (!user || !role) {
      router.replace("/login");
      return;
    }
    if (role !== requiredRole) {
      router.replace(roleHomeRoute(role));
    }
  }, [hydrated, user, role, requiredRole, router]);

  if (!hydrated || !user || role !== requiredRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F3]">
        <div className="text-center">
          <BrandLogo className="justify-center" />
          <p className="mt-3 text-sm text-[#626262]">
            Loading {roleLabel} workspace...
          </p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    toast.success("Signed out of demo session.");
    router.push("/login");
  };

  const activeLabel =
    navItems.find((item) => pathname.startsWith(item.href))?.label ?? roleLabel;

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-clip bg-[#FFF8F3]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#EEEEEE] bg-white lg:flex">
        <div className="border-b border-[#EEEEEE] px-5 py-4">
          <BrandLogo />
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#FFF0E5] px-2.5 py-1 text-xs font-semibold text-[#C24F0E]">
            {roleLabel} Workspace
          </div>
        </div>

        <nav
          aria-label={`${roleLabel} navigation`}
          className="flex-1 space-y-1 overflow-y-auto p-3"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#FFF0E5] text-[#C24F0E]"
                    : "text-[#252525] hover:bg-[#FFF8F3]"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="rounded-full bg-[#D94A4A] px-2 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[#EEEEEE] p-3">
          <Button
            variant="ghost"
            className="w-full justify-start text-xs"
            onClick={() => {
              resetAllDemoData();
              toast.success("Demo data reset to initial seed values.");
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Demo Data
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 w-full max-w-full items-center justify-between gap-2 border-b border-[#EEEEEE] bg-white px-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <div className="shrink-0 lg:hidden">
              <BrandLogo compact />
            </div>
            <h1 className="min-w-0 truncate font-heading text-base font-semibold text-[#252525] sm:text-lg">
              {activeLabel}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <DemoRoleSwitcher compact />
            <div className="hidden items-center gap-2.5 border-l border-[#EEEEEE] pl-3 sm:flex">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-xs font-semibold text-[#C24F0E]">
                {getInitials(user.name)}
              </div>
              <div className="hidden leading-tight md:block">
                <p className="text-xs font-semibold text-[#252525]">
                  {user.name}
                </p>
                <p className="text-[11px] text-[#626262]">{roleLabel}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Logout"
              className="h-9 w-9 shrink-0 lg:hidden"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-[1360px] flex-1 px-3 py-4 pb-24 sm:px-6 sm:py-5 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label={`${roleLabel} mobile navigation`}
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-[#EEEEEE] bg-white px-1 py-1.5 lg:hidden"
      >
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-[11px] font-medium transition-colors",
                active ? "text-[#C24F0E]" : "text-[#626262]"
              )}
            >
              <div className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D94A4A] px-1 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
