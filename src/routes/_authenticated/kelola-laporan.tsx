import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { NoAccess, PageHeader, Panel, selectClass, StatusBadge } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REPORT_STATUSES, STATUS_LABEL } from "@/data/constants";
import type { Report } from "@/data/types";
import { formatDate, formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { updateReportStatus, useAppState, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated/kelola-laporan")({
  validateSearch: z.object({ status: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Kelola Laporan — CekModus" },
      { name: "description", content: "Tinjau dan verifikasi laporan yang masuk." },
      { property: "og:title", content: "Kelola Laporan — CekModus" },
      { property: "og:description", content: "Tinjau dan verifikasi laporan yang masuk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ManageReportsPage,
});

const chip =
  "inline-flex h-9 items-center rounded-full border px-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted";
const chipActive = "border-transparent bg-primary-strong text-primary-foreground hover:bg-primary-strong";

function ReportCard({ report, reporter }: { report: Report; reporter: string }) {
  const [status, setStatus] = useState(report.status);
  const [note, setNote] = useState(report.adminNote);

  function onSave() {
    const text = note.trim() || `Status diubah menjadi ${STATUS_LABEL[status]}.`;
    updateReportStatus(report.id, status, text);
    setNote(text);
    toast.success(`Laporan ${report.id} diperbarui.`);
  }

  return (
    <Panel>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="font-bold break-words">{report.title}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {report.id} · {reporter} · {formatDate(report.createdAt)}
          </p>
        </div>
        <StatusBadge status={report.status} />
      </div>
      <p className="mt-3 text-sm break-words">{report.chronology}</p>
      <p className="mt-2 text-xs text-muted-foreground">
        {report.type} · {report.platform} · Kejadian {formatDate(report.incidentDate)} · Kerugian{" "}
        {formatRupiah(report.loss)} · {report.hasScreenshot ? "Ada bukti" : "Tanpa bukti"}
      </p>
      <div className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-end">
        <div className="space-y-1.5">
          <Label htmlFor={`status-${report.id}`}>Status</Label>
          <select
            id={`status-${report.id}`}
            className={selectClass}
            value={status}
            onChange={(event) => {
              const next = REPORT_STATUSES.find((item) => item === event.target.value);
              if (next) setStatus(next);
            }}
          >
            {REPORT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {STATUS_LABEL[item]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`note-${report.id}`}>Catatan untuk pelapor</Label>
          <Input
            id={`note-${report.id}`}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Opsional"
          />
        </div>
        <Button type="button" onClick={onSave}>
          Simpan
        </Button>
      </div>
    </Panel>
  );
}

function ManageReportsPage() {
  const app = useAppState();
  const user = useCurrentUser();
  const { status } = Route.useSearch();

  if (user?.role !== "admin") return <NoAccess />;

  const active = REPORT_STATUSES.find((item) => item === status);
  const shown = active ? app.reports.filter((report) => report.status === active) : app.reports;
  const nameOf = (id: string) => app.users.find((item) => item.id === id)?.name ?? "Pengguna";

  return (
    <>
      <PageHeader
        title="Kelola Laporan"
        description="Tinjau laporan dari pengguna, ubah statusnya, dan beri catatan."
      />
      <nav aria-label="Saring status" className="-mx-1 overflow-x-auto px-1">
        <ul className="flex gap-2 pb-1">
          <li>
            <Link to="/kelola-laporan" className={cn(chip, !active && chipActive)}>
              Semua ({app.reports.length})
            </Link>
          </li>
          {REPORT_STATUSES.map((item) => (
            <li key={item}>
              <Link
                to="/kelola-laporan"
                search={{ status: item }}
                className={cn(chip, active === item && chipActive)}
              >
                {STATUS_LABEL[item]} (
                {app.reports.filter((report) => report.status === item).length})
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {shown.length === 0 ? (
        <Panel className="mt-4 text-center text-sm text-muted-foreground">
          Tidak ada laporan dengan status ini.
        </Panel>
      ) : (
        <ul className="mt-4 space-y-4">
          {shown.map((report) => (
            <li key={report.id}>
              <ReportCard report={report} reporter={nameOf(report.userId)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
