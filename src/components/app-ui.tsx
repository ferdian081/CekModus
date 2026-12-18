import { Link } from "@tanstack/react-router";
import { ShieldCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { LEVEL_LABEL, STATUS_LABEL } from "@/data/constants";
import type { ReportStatus, RiskLevel } from "@/data/types";
import { cn } from "@/lib/utils";

export const selectClass =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-extrabold tracking-tight", className)}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-strong text-primary-foreground">
        <ShieldCheck className="size-5" aria-hidden />
      </span>
      <span className="text-lg">CekModus</span>
    </span>
  );
}

const STATUS_STYLE: Record<ReportStatus, string> = {
  menunggu: "bg-risk-medium-soft text-risk-medium",
  ditinjau: "bg-secondary text-secondary-foreground",
  terverifikasi: "bg-accent text-accent-foreground",
  ditolak: "bg-risk-low-soft text-risk-low",
};

const LEVEL_STYLE: Record<RiskLevel, string> = {
  tinggi: "bg-risk-high-soft text-risk-high",
  sedang: "bg-risk-medium-soft text-risk-medium",
  rendah: "bg-risk-low-soft text-risk-low",
};

const pill = "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap";

export function StatusBadge({ status }: { status: ReportStatus }) {
  return <span className={cn(pill, STATUS_STYLE[status])}>{STATUS_LABEL[status]}</span>;
}

export function LevelBadge({ level }: { level: RiskLevel }) {
  return <span className={cn(pill, LEVEL_STYLE[level])}>{LEVEL_LABEL[level]}</span>;
}

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
      <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
    </header>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-2xl border bg-card p-5 text-card-foreground shadow-soft", className)}>
      {children}
    </section>
  );
}

export function StatCard({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: number }) {
  return (
    <Panel className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-2xl font-bold leading-tight">{value}</p>
        <p className="truncate text-sm text-muted-foreground">{label}</p>
      </div>
    </Panel>
  );
}

export function NoAccess() {
  return (
    <Panel className="mx-auto max-w-md text-center">
      <h1 className="text-lg font-bold">Halaman ini khusus admin</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Akunmu tidak memiliki akses ke halaman ini.
      </p>
      <Button asChild className="mt-4">
        <Link to="/dasbor">Kembali ke dasbor</Link>
      </Button>
    </Panel>
  );
}
