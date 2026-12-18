import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { NoAccess, PageHeader, Panel } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { saveUser, useAppState, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated/pengguna")({
  head: () => ({
    meta: [
      { title: "Pengguna — CekModus" },
      { name: "description", content: "Daftar pengguna CekModus dan status akunnya." },
      { property: "og:title", content: "Pengguna — CekModus" },
      { property: "og:description", content: "Daftar pengguna CekModus dan status akunnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UsersPage,
});

function UsersPage() {
  const app = useAppState();
  const user = useCurrentUser();
  if (user?.role !== "admin") return <NoAccess />;

  return (
    <>
      <PageHeader
        title="Pengguna"
        description="Lihat akun yang terdaftar dan aktifkan atau nonaktifkan aksesnya."
      />
      <ul className="grid gap-3 md:grid-cols-2">
        {app.users.map((item) => {
          const reports = app.reports.filter((report) => report.userId === item.id).length;
          return (
            <li key={item.id}>
              <Panel className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.email}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.role === "admin" ? "Admin" : "Pengguna"} · {item.city} · Bergabung{" "}
                    {formatDate(item.joinedAt)} · {reports} laporan
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold",
                      item.active
                        ? "bg-accent text-accent-foreground"
                        : "bg-risk-low-soft text-risk-low",
                    )}
                  >
                    {item.active ? "Aktif" : "Nonaktif"}
                  </span>
                  {item.locked ? (
                    <span className="text-xs text-muted-foreground">Akun demo</span>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        saveUser({ ...item, active: !item.active });
                        toast.success(
                          `${item.name} ${item.active ? "dinonaktifkan" : "diaktifkan"}.`,
                        );
                      }}
                    >
                      {item.active ? "Nonaktifkan" : "Aktifkan"}
                    </Button>
                  )}
                </div>
              </Panel>
            </li>
          );
        })}
      </ul>
    </>
  );
}
