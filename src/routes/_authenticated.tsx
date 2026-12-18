import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import {
  BookOpenText,
  ClipboardList,
  FileWarning,
  LayoutDashboard,
  LogOut,
  ScanSearch,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { initials } from "@/lib/format";
import { getCurrentUser, logout, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated")({
  component: AppLayout,
});

const CLIENT_NAV = [
  { to: "/dasbor", label: "Dasbor", icon: LayoutDashboard },
  { to: "/cek-pesan", label: "Cek Pesan", icon: ScanSearch },
  { to: "/lapor", label: "Lapor", icon: FileWarning },
  { to: "/modus", label: "Daftar Modus", icon: BookOpenText },
] as const;

const ADMIN_NAV = [
  { to: "/dasbor", label: "Dasbor", icon: LayoutDashboard },
  { to: "/kelola-laporan", label: "Kelola Laporan", icon: ClipboardList },
  { to: "/pengguna", label: "Pengguna", icon: Users },
  { to: "/cek-pesan", label: "Cek Pesan", icon: ScanSearch },
  { to: "/modus", label: "Daftar Modus", icon: BookOpenText },
] as const;

function AppLayout() {
  const user = useCurrentUser();
  const navigate = useNavigate();

  // The session lives in the browser, so the check runs after the page loads.
  useEffect(() => {
    if (!getCurrentUser()) void navigate({ to: "/masuk", replace: true });
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Memuat…
      </div>
    );
  }

  const nav = user.role === "admin" ? ADMIN_NAV : CLIENT_NAV;

  function onLogout() {
    logout();
    toast.success("Kamu sudah keluar.");
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/dasbor" aria-label="Dasbor CekModus">
            <Logo />
          </Link>
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden min-w-0 text-right sm:block">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">
                {user.role === "admin" ? "Admin" : "Pengguna"}
              </p>
            </div>
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground"
            >
              {initials(user.name)}
            </span>
            <Button variant="outline" size="sm" onClick={onLogout}>
              <LogOut aria-hidden /> Keluar
            </Button>
          </div>
        </div>
        <nav aria-label="Menu utama" className="mx-auto max-w-6xl overflow-x-auto px-4 sm:px-6">
          <ul className="flex gap-1 pb-2">
            {nav.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  activeProps={{
                    className: "bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground",
                  }}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="page-enter mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}
