import { Store } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  showTagline = false,
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F47721] text-white">
        <Store className="h-5 w-5" aria-hidden="true" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <p className="truncate font-heading text-base font-semibold leading-tight text-[#252525]">
            {APP_NAME}
          </p>
          {showTagline && (
            <p className="truncate text-xs text-[#626262]">{APP_TAGLINE}</p>
          )}
        </div>
      )}
    </div>
  );
}
