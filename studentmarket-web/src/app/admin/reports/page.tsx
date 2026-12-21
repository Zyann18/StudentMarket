"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/common-blocks";
import { ReportStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, Textarea } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import { useReportStore } from "@/stores/report-store";
import type { Report, ReportStatus } from "@/types";

export default function AdminReportsPage() {
  const { reports, updateReport } = useReportStore();
  const [filter, setFilter] = useState<"all" | ReportStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [nextStatus, setNextStatus] = useState<ReportStatus>("under_review");
  const [notes, setNotes] = useState("");

  const filtered =
    filter === "all" ? reports : reports.filter((r) => r.status === filter);

  const openEditor = (report: Report) => {
    setSelectedId(report.id);
    setNextStatus(report.status);
    setNotes(report.adminNotes ?? "");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "under_review", "resolved", "rejected"] as const).map(
          (st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize ${
                filter === st
                  ? "border-[#D95D13] bg-[#FFF0E5] text-[#C24F0E]"
                  : "border-[#E0D6CE] bg-white text-[#252525]"
              }`}
            >
              {st.replace("_", " ")}
            </button>
          )
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Flag}
          title="No reports in this status"
          message="Select All to review every submitted report."
          actionLabel="Show All Reports"
          onAction={() => setFilter("all")}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((report) => (
            <Card key={report.id} className="space-y-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#252525]">
                    {report.id} • {report.productName}
                  </p>
                  <p className="text-xs text-[#626262]">
                    {report.reason} • {report.storeName} • By{" "}
                    {report.reporterName} • {formatDate(report.createdAt)}
                  </p>
                </div>
                <ReportStatusBadge status={report.status} />
              </div>

              <p className="text-sm text-[#252525]">{report.description}</p>

              {report.adminNotes && selectedId !== report.id && (
                <p className="rounded-xl bg-[#FFF8F3] px-3 py-2 text-xs text-[#252525]">
                  <strong>Admin notes:</strong> {report.adminNotes}
                </p>
              )}

              {selectedId === report.id ? (
                <div className="space-y-3 border-t border-[#EEEEEE] pt-3">
                  <Select
                    aria-label="Report status"
                    value={nextStatus}
                    onChange={(e) =>
                      setNextStatus(e.target.value as ReportStatus)
                    }
                    className="max-w-xs"
                  >
                    <option value="pending">Pending</option>
                    <option value="under_review">Under Review</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                  </Select>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add review notes for this report..."
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        updateReport(report.id, nextStatus, notes.trim());
                        setSelectedId(null);
                        toast.success(`${report.id} updated.`);
                      }}
                    >
                      Save Update
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEditor(report)}
                >
                  Review & Update Status
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
