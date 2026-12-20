"use client";

import { useState } from "react";
import { Search, Users } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/common-blocks";
import { AccountStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { getInitials } from "@/lib/utils";
import { useUserStore } from "@/stores/user-store";
import type { UserRole } from "@/types";

export default function AdminUsersPage() {
  const { users, toggleRestriction } = useUserStore();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | UserRole>("all");

  const filtered = users.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    const q = query.trim().toLowerCase();
    if (
      q &&
      !u.name.toLowerCase().includes(q) &&
      !u.email.toLowerCase().includes(q) &&
      !u.studyProgram.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or study program..."
            className="pl-10"
          />
        </div>
        <Select
          aria-label="Filter users by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as "all" | UserRole)}
          className="w-40"
        >
          <option value="all">All roles</option>
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No users found"
          message="Try adjusting your search or role filter."
          actionLabel="Reset"
          onAction={() => {
            setQuery("");
            setRoleFilter("all");
          }}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((user) => (
            <Card
              key={user.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-sm font-semibold text-[#C24F0E]">
                  {getInitials(user.name)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#252525]">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-[#626262]">
                    {user.email} • {user.studyProgram} ({user.studentId})
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-[#EBF3FB] capitalize text-[#2C6EB2]">
                  {user.role}
                </Badge>
                <AccountStatusBadge status={user.status} />
                {user.role !== "admin" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      toggleRestriction(user.id);
                      toast.info(
                        user.status === "active"
                          ? `${user.name} restricted (mock status).`
                          : `${user.name} reactivated.`
                      );
                    }}
                  >
                    {user.status === "active" ? "Restrict" : "Activate"}
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
