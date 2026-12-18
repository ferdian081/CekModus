import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { PageHeader, Panel, selectClass } from "@/components/app-ui";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SCAM_CATEGORIES } from "@/data/constants";
import { listSearchSchema, mergeListSearch } from "@/lib/search";
import { useAppState } from "@/store/store";

export const Route = createFileRoute("/_authenticated/modus")({
  validateSearch: listSearchSchema,
  head: () => ({
    meta: [
      { title: "Daftar Modus Penipuan — CekModus" },
      { name: "description", content: "Kenali modus penipuan digital, tanda-tanda, dan cara menghindarinya." },
      { property: "og:title", content: "Daftar Modus Penipuan — CekModus" },
      { property: "og:description", content: "Kenali modus penipuan digital dan cara menghindarinya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PatternsPage,
});

function PatternsPage() {
  const app = useAppState();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const query = (search.q ?? "").toLowerCase();
  const category = search.kategori ?? "";

  const shown = app.patterns.filter(
    (pattern) =>
      (category === "" || pattern.category === category) &&
      (query === "" ||
        pattern.name.toLowerCase().includes(query) ||
        pattern.description.toLowerCase().includes(query)),
  );

  return (
    <>
      <PageHeader
        title="Daftar Modus Penipuan"
        description="Pelajari cara kerja tiap modus supaya lebih mudah mengenalinya."
      />
      <Panel className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="space-y-1.5">
          <Label htmlFor="q">Cari modus</Label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              id="q"
              type="search"
              className="pl-9"
              value={search.q ?? ""}
              placeholder="Contoh: undian, kurir, OTP"
              onChange={(event) =>
                void navigate({
                  to: ".",
                  search: (prev) => mergeListSearch(prev, { q: event.target.value }),
                  replace: true,
                })
              }
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="kategori">Kategori</Label>
          <select
            id="kategori"
            className={selectClass}
            value={category}
            onChange={(event) =>
              void navigate({
                to: ".",
                search: (prev) => mergeListSearch(prev, { kategori: event.target.value }),
                replace: true,
              })
            }
          >
            <option value="">Semua kategori</option>
            {SCAM_CATEGORIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </Panel>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {shown.length} modus ditemukan
      </p>

      {shown.length === 0 ? (
        <Panel className="mt-3 text-center text-sm text-muted-foreground">
          Tidak ada modus yang cocok. Coba kata kunci atau kategori lain.
        </Panel>
      ) : (
        <ul className="mt-3 grid gap-4 md:grid-cols-2">
          {shown.map((pattern) => (
            <li key={pattern.id}>
              <Panel className="h-full">
                <span className="inline-flex rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  {pattern.category}
                </span>
                <h2 className="mt-3 text-lg font-bold">{pattern.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{pattern.description}</p>
                <h3 className="mt-4 text-sm font-bold">Tanda-tanda</h3>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                  {pattern.signs.map((sign) => (
                    <li key={sign}>{sign}</li>
                  ))}
                </ul>
                <h3 className="mt-3 text-sm font-bold">Cara menghindari</h3>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                  {pattern.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </Panel>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
