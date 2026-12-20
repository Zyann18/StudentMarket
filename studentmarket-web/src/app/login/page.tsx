"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserCog,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { roleHomeRoute } from "@/lib/constants";
import { useAuthStore } from "@/stores/auth-store";
import type { UserProfile, UserRole } from "@/types";

const loginSchema = z.object({
  username: z.string().email("Enter a valid demo email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const DEMO_SHORTCUTS: Array<{
  role: UserRole;
  label: string;
  username: string;
  password: string;
  desc: string;
  icon: typeof ShoppingBag;
}> = [
  {
    role: "buyer",
    label: "Login as Buyer",
    username: "buyer@studentmarket.local",
    password: "Buyer123!",
    desc: "Browse, filter, chat, rate",
    icon: ShoppingBag,
  },
  {
    role: "seller",
    label: "Login as Seller",
    username: "seller@studentmarket.local",
    password: "Seller123!",
    desc: "Products, stock, orders",
    icon: Store,
  },
  {
    role: "admin",
    label: "Login as Admin",
    username: "admin@studentmarket.local",
    password: "Admin123!",
    desc: "Verify sellers & reports",
    icon: UserCog,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const fillShortcut = (username: string, password: string, label: string) => {
    setValue("username", username, { shouldValidate: true });
    setValue("password", password, { shouldValidate: true });
    setAuthError(null);
    toast.info(`Loaded ${label} credentials into the form.`);
  };

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    try {
      const response = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        role?: UserRole;
        user?: UserProfile;
        demoMode?: boolean;
      };

      if (!response.ok || !data.ok || !data.role || !data.user) {
        setAuthError(
          data.message ?? "Invalid credentials. Please check and try again."
        );
        return;
      }

      setSession(data.user, data.role, data.demoMode ?? true);
      toast.success(`Welcome back, ${data.user.name}`);
      router.push(roleHomeRoute(data.role));
    } catch {
      setAuthError("Unable to reach the local demo login endpoint.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF8F3] px-4 py-8">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left brand panel */}
        <section className="hidden space-y-6 lg:col-span-6 lg:block">
          <BrandLogo showTagline />
          <h1 className="font-heading text-4xl font-semibold leading-tight text-[#252525]">
            A cleaner campus marketplace for students to buy and sell.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-[#626262]">
            Explore three independent role workspaces designed for academic
            presentations. All transactions, messages, and approvals run locally
            in your browser with Zustand and localStorage.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#D95D13]">
                <ShoppingBag className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#252525]">
                  Buyer (Pembeli)
                </p>
                <p className="text-xs text-[#626262]">
                  Search campus listings, check verified sellers, chat, and post ratings.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#D95D13]">
                <Store className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#252525]">
                  Seller (Penjual)
                </p>
                <p className="text-xs text-[#626262]">
                  Manage products, prevent negative stock, handle orders, and reply to buyers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#D95D13]">
                <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#252525]">Admin</p>
                <p className="text-xs text-[#626262]">
                  Verify student seller applications, monitor products, and resolve reports.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right login card */}
        <section className="lg:col-span-6">
          <Card className="mx-auto max-w-md p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <div className="lg:hidden">
                <BrandLogo />
              </div>
              <span className="hidden font-heading text-xl font-semibold text-[#252525] lg:inline">
                Sign in
              </span>
              <Badge className="bg-[#FFF0E5] text-[#C24F0E]">
                Prototype Demo
              </Badge>
            </div>
            <p className="mt-2 text-sm text-[#626262]">
              Credentials are validated server-side via{" "}
              <code className="rounded bg-[#FFF8F3] px-1.5 py-0.5 text-xs text-[#C24F0E]">
                /api/demo-login
              </code>
              .
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-4"
              noValidate
            >
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="email"
                  autoComplete="email"
                  placeholder="buyer@studentmarket.local"
                  {...register("username")}
                />
                {errors.username && (
                  <p className="text-xs text-[#D94A4A]">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter demo password"
                    className="pr-11"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#626262] hover:bg-[#FFF0E5] hover:text-[#C24F0E]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-[#D94A4A]">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#D94A4A]/30 bg-[#FCECEC] px-3.5 py-2.5 text-xs font-medium text-[#D94A4A]"
                >
                  {authError}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                )}
                {isSubmitting ? "Validating..." : "Login"}
              </Button>
            </form>

            <div className="mt-6 border-t border-[#EEEEEE] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#626262]">
                Demo Account Shortcuts
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {DEMO_SHORTCUTS.map((shortcut) => {
                  const Icon = shortcut.icon;
                  return (
                    <button
                      key={shortcut.role}
                      type="button"
                      onClick={() =>
                        fillShortcut(
                          shortcut.username,
                          shortcut.password,
                          shortcut.role
                        )
                      }
                      className="flex flex-col items-start rounded-xl border border-[#E0D6CE] bg-[#FFF8F3] p-2.5 text-left transition-colors hover:border-[#F47721] hover:bg-[#FFF0E5]"
                    >
                      <Icon
                        className="h-4 w-4 text-[#D95D13]"
                        aria-hidden="true"
                      />
                      <span className="mt-1.5 text-xs font-semibold text-[#252525]">
                        {shortcut.label.replace("Login as ", "")}
                      </span>
                      <span className="text-[11px] text-[#626262]">
                        {shortcut.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#626262]">
                Prototype-only authentication for academic demonstrations. Do
                not treat this demo flow as production security.
              </p>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
