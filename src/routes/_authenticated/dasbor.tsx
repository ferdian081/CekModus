import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenText,
  CircleCheck,
  ClipboardList,
  FileWarning,
  Hourglass,
  Lightbulb,
  ScanSearch,
  Users,
} from "lucide-react";

import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { REPORT_STATUSES, SAFETY_TIPS, STATUS_LABEL } from "@/data/constants";
import type { Report, User } from "@/data/types";
import { formatDate } from "@/lib/format";
import { useAppState, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated/dasbor")({
  head: () => ({
    meta: [
      { title: "Dasbor — CekModus" },
      { name: "description", content: "Ringkasan aktivitas dan laporan di CekModus." },
      { property: "og:title", content: "Dasbor — CekModus" },
      { property: "og:description", content: "Ringkasan aktivitas dan laporan di CekModus." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const user = useCurrentUser();
  if (!user) return null;
  return user.role === "admin" ? <AdminDashboard /> : <ClientDashboard user={user} />;
}

function ReportList({ reports, empty }: { reports: Report[]; empty: string }) {
  if (reports.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="divide-y">
      {reports.map((report) => (
        <li
          key={report.id}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{report.title}</p>
            <p className="truncate text-xs text-muted-foreground">
              {report.id} · {report.type} · {formatDate(report.createdAt)}
            </p>
          </div>
          <StatusBadge status={report.status} />
        </li>
      ))}
    </ul>
  );
}

function ClientDashboard({ user }: { user: User }) {
  const app = useAppState();
  const myReports = app.reports.filter((report) => report.userId === user.id);
  const myAnalyses = app.analyses.filter((analysis) => analysis.userId === user.id);
  const verified = myReports.filter((report) => report.status === "terverifikasi").length;
  const tip = SAFETY_TIPS[new Date().getDate() % SAFETY_TIPS.length] ?? SAFETY_TIPS[0];

  return (
    <>
      <PageHeader
        title={`Halo, ${user.name.split(" ")[0] ?? user.name}!`}
        description="Periksa pesan yang mencurigakan, laporkan kejadian, dan pelajari modus terbaru."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={ScanSearch} label="Pemeriksaan tersimpan" value={myAnalyses.length} />
        <StatCard icon={FileWarning} label="Laporan saya" value={myReports.length} />
        <StatCard icon={CircleCheck} label="Laporan terverifikasi" value={verified} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Laporan terbaru saya</h2>
            <Button asChild variant="outline" size="sm">
              <Link to="/lapor">Buat laporan</Link>
            </Button>
          </div>
          <ReportList reports={myReports.slice(0, 5)} empty="Kamu belum membuat laporan." />
        </Panel>

        <div className="space-y-4">
          <Panel>
            <h2 className="text-lg font-bold">Mulai dari sini</h2>
            <div className="mt-3 grid gap-2">
              <Button asChild>
                <Link to="/cek-pesan">
                  <ScanSearch aria-hidden /> Cek pesan
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/modus">
                  <BookOpenText aria-hidden /> Lihat daftar modus
                </Link>
              </Button>
            </div>
          </Panel>
          <Panel className="bg-accent text-accent-foreground">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <Lightbulb className="size-4" aria-hidden /> Tips hari ini
            </h2>
            <p className="mt-2 text-sm">{tip}</p>
          </Panel>
        </div>
      </div>
    </>
  );
}

function AdminDashboard() {
  const app = useAppState();
  const total = app.reports.length;
  const pending = app.reports.filter((report) => report.status === "menunggu").length;
  const clients = app.users.filter((user) => user.role === "client").length;

  return (
    <>
      <PageHeader
        title="Dasbor Admin"
        description="Pantau laporan yang masuk, pengguna, dan data modus penipuan."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Pengguna terdaftar" value={clients} />
        <StatCard icon={ClipboardList} label="Total laporan" value={total} />
        <StatCard icon={Hourglass} label="Menunggu verifikasi" value={pending} />
        <StatCard icon={BookOpenText} label="Modus tercatat" value={app.patterns.length} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Laporan terbaru</h2>
            <Button asChild variant="outline" size="sm">
              <Link to="/kelola-laporan">Kelola laporan</Link>
            </Button>
          </div>
          <ReportList reports={app.reports.slice(0, 6)} empty="Belum ada laporan." />
        </Panel>

        <Panel>
          <h2 className="text-lg font-bold">Laporan per status</h2>
          <ul className="mt-4 space-y-4">
            {REPORT_STATUSES.map((status) => {
              const count = app.reports.filter((report) => report.status === status).length;
              const percent = total === 0 ? 0 : Math.round((count / total) * 100);
              return (
                <li key={status}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span>{STATUS_LABEL[status]}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary-strong"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </>
  );
}
