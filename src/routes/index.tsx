import { createFileRoute, Link } from "@tanstack/react-router";
import { FileWarning, ScanSearch, ShieldAlert } from "lucide-react";

import { Logo } from "@/components/app-ui";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CekModus — Kenali Modusnya, Lindungi Dirimu" },
      {
        name: "description",
        content:
          "Periksa pesan mencurigakan, pelajari modus penipuan digital, dan laporkan kejadian lewat CekModus.",
      },
      { property: "og:title", content: "CekModus — Kenali Modusnya, Lindungi Dirimu" },
      {
        property: "og:description",
        content: "Platform edukasi untuk mengenali dan melaporkan penipuan digital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    icon: ScanSearch,
    title: "Cek Pesan",
    text: "Tempel pesan yang mencurigakan dan lihat ciri-ciri penipuan yang ditemukan beserta skornya.",
  },
  {
    icon: ShieldAlert,
    title: "Daftar Modus",
    text: "Kenali 20 modus penipuan yang sering beredar, lengkap dengan tanda-tanda dan cara menghindarinya.",
  },
  {
    icon: FileWarning,
    title: "Lapor Kejadian",
    text: "Catat kejadian yang kamu alami dan pantau status verifikasinya dari admin.",
  },
] as const;

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Logo />
        <Button asChild size="sm">
          <Link to="/masuk">Masuk</Link>
        </Button>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <section className="page-enter rounded-3xl bg-navy px-6 py-14 text-background shadow-lift sm:px-12 sm:py-20">
          <p className="inline-flex rounded-full bg-background/10 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
            Platform edukasi penipuan digital
          </p>
          <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
            Kenali Modusnya, Lindungi Dirimu.
          </h1>
          <p className="mt-4 max-w-xl text-base text-background/80 sm:text-lg">
            Ragu dengan pesan yang baru kamu terima? Periksa dulu di CekModus sebelum membalas,
            menekan tautan, atau mengirim uang.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/masuk">Coba dengan akun demo</Link>
            </Button>
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border bg-card p-6 shadow-soft">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-lg font-bold">{title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </article>
          ))}
        </section>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          CekModus adalah prototipe edukasi. Hasil pemeriksaan bukan kepastian, dan seluruh data di
          dalamnya adalah data contoh.
        </p>
      </main>
    </div>
  );
}
