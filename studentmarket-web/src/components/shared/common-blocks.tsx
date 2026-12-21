import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = "orange",
}: {
  label: string;
  value: string | number;
  helper?: string;
  icon: LucideIcon;
  tone?: "orange" | "green" | "blue" | "amber" | "red";
}) {
  const tones = {
    orange: "bg-[#FFF0E5] text-[#D95D13]",
    green: "bg-[#E9F6EF] text-[#2E9B65]",
    blue: "bg-[#EBF3FB] text-[#2C6EB2]",
    amber: "bg-[#FFF4E0] text-[#B86F0C]",
    red: "bg-[#FCECEC] text-[#D94A4A]",
  };
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#626262]">{label}</p>
          <p className="mt-2 font-heading text-2xl font-semibold text-[#252525]">
            {value}
          </p>
          {helper && (
            <p className="mt-1 text-xs text-[#626262] truncate">{helper}</p>
          )}
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </Card>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  message,
  actionLabel,
  onAction,
}: {
  icon: LucideIcon;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Card className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E5] text-[#D95D13]">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-heading text-lg font-semibold text-[#252525]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#626262]">{message}</p>
      {actionLabel && onAction && (
        <Button className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}
