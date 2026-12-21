"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_REPORTS } from "@/data/reports";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Report, ReportStatus } from "@/types";

interface ReportState {
  reports: Report[];
  addReport: (report: Omit<Report, "id" | "createdAt" | "status">) => void;
  updateReport: (id: string, status: ReportStatus, adminNotes?: string) => void;
  reset: () => void;
}

export const useReportStore = create<ReportState>()(
  persist(
    (set) => ({
      reports: INITIAL_REPORTS,
      addReport: (input) =>
        set((state) => ({
          reports: [
            {
              ...input,
              id: `REP-${Math.floor(300 + Math.random() * 699)}`,
              status: "pending",
              createdAt: new Date().toISOString(),
            },
            ...state.reports,
          ],
        })),
      updateReport: (id, status, adminNotes) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, status, adminNotes } : r
          ),
        })),
      reset: () => set({ reports: INITIAL_REPORTS }),
    }),
    { name: STORAGE_KEYS.reports }
  )
);
