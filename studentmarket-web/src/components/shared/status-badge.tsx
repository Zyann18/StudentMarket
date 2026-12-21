import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/card";
import type {
  AccountStatus,
  OrderStatus,
  ReportStatus,
  VerificationStatus,
} from "@/types";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === "approved") {
    return (
      <Badge className="bg-[#E9F6EF] text-[#2E9B65]">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Verified
      </Badge>
    );
  }
  if (status === "pending") {
    return (
      <Badge className="bg-[#FFF4E0] text-[#B86F0C]">
        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
        Pending
      </Badge>
    );
  }
  return (
    <Badge className="bg-[#FCECEC] text-[#D94A4A]">
      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
      Rejected
    </Badge>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    pending: "bg-[#FFF4E0] text-[#B86F0C]",
    accepted: "bg-[#EBF3FB] text-[#2C6EB2]",
    processing: "bg-[#EBF3FB] text-[#2C6EB2]",
    completed: "bg-[#E9F6EF] text-[#2E9B65]",
    cancelled: "bg-[#FCECEC] text-[#D94A4A]",
  };
  const labels: Record<OrderStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    processing: "Processing",
    completed: "Completed",
    cancelled: "Cancelled",
  };
  return <Badge className={styles[status]}>{labels[status]}</Badge>;
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const styles: Record<ReportStatus, string> = {
    pending: "bg-[#FFF4E0] text-[#B86F0C]",
    under_review: "bg-[#EBF3FB] text-[#2C6EB2]",
    resolved: "bg-[#E9F6EF] text-[#2E9B65]",
    rejected: "bg-[#FCECEC] text-[#D94A4A]",
  };
  const labels: Record<ReportStatus, string> = {
    pending: "Pending",
    under_review: "Under Review",
    resolved: "Resolved",
    rejected: "Rejected",
  };
  return <Badge className={styles[status]}>{labels[status]}</Badge>;
}

export function AccountStatusBadge({ status }: { status: AccountStatus }) {
  return status === "active" ? (
    <Badge className="bg-[#E9F6EF] text-[#2E9B65]">Active</Badge>
  ) : (
    <Badge className="bg-[#FCECEC] text-[#D94A4A]">Restricted</Badge>
  );
}
