import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEMO_ADMIN, DEMO_CLIENT } from "@/data/constants";
import { getCurrentUser, login, type AuthResult } from "@/store/store";

export const Route = createFileRoute("/masuk")({
  head: () => ({
    meta: [
      { title: "Masuk — CekModus" },
      { name: "description", content: "Masuk ke CekModus dengan akun demo admin atau pengguna." },
      { property: "og:title", content: "Masuk — CekModus" },
      { property: "og:description", content: "Masuk ke CekModus dengan akun demo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (getCurrentUser()) void navigate({ to: "/dasbor", replace: true });
  }, [navigate]);

  function finish(result: AuthResult) {
    if (!result.ok) {
      setError(result.error);
      return;
    }
    toast.success(`Selamat datang, ${result.user.name}!`);
    void navigate({ to: "/dasbor" });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Isi email dan kata sandi terlebih dahulu.");
      return;
    }
    finish(login(email, password));
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="page-enter w-full max-w-md">
        <Link to="/" className="mb-6 inline-block" aria-label="Beranda CekModus">
          <Logo />
        </Link>
        <div className="rounded-2xl border bg-card p-6 shadow-lift sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight">Masuk ke akunmu</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Gunakan salah satu akun demo di bawah untuk mencoba.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@contoh.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Kata sandi</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            {error && (
              <p role="alert" className="rounded-lg bg-risk-high-soft px-3 py-2 text-sm text-risk-high">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full">
              Masuk
            </Button>
          </form>

          <div className="mt-6 border-t pt-5">
            <p className="text-sm font-semibold">Akun demo</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => finish(login(DEMO_ADMIN.email, DEMO_ADMIN.password))}
              >
                <ShieldCheck aria-hidden /> Masuk sebagai Admin
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => finish(login(DEMO_CLIENT.email, DEMO_CLIENT.password))}
              >
                <UserRound aria-hidden /> Masuk sebagai Pengguna
              </Button>
            </div>
            <dl className="mt-4 space-y-1 text-xs text-muted-foreground">
              <div>
                <dt className="inline font-semibold">Admin: </dt>
                <dd className="inline">
                  {DEMO_ADMIN.email} / {DEMO_ADMIN.password}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold">Pengguna: </dt>
                <dd className="inline">
                  {DEMO_CLIENT.email} / {DEMO_CLIENT.password}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
