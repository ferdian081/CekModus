import { createFileRoute } from "@tanstack/react-router";
import { Save, ScanSearch, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { LevelBadge, PageHeader, Panel, selectClass } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PLATFORMS } from "@/data/constants";
import { analyzeMessage, type AnalysisResult, type Range } from "@/lib/analyzer";
import { formatDate } from "@/lib/format";
import { deleteAnalysis, saveAnalysis, useAppState, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated/cek-pesan")({
  head: () => ({
    meta: [
      { title: "Cek Pesan — CekModus" },
      { name: "description", content: "Periksa ciri-ciri penipuan pada pesan yang kamu terima." },
      { property: "og:title", content: "Cek Pesan — CekModus" },
      { property: "og:description", content: "Periksa ciri-ciri penipuan pada pesan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckPage,
});

const EXAMPLES = [
  {
    label: "Contoh pesan penipuan",
    text: "SELAMAT! Nomor Anda terpilih sebagai pemenang undian Rp50.000.000. Segera kirimkan kode OTP Anda dan klik http://hadiah-resmi.xyz/klaim sebelum hangus hari ini!",
  },
  {
    label: "Contoh peringatan resmi",
    text: "Jangan berikan kode OTP kepada siapa pun, termasuk petugas bank.",
  },
] as const;

const SCORE_COLOR = {
  tinggi: "text-risk-high",
  sedang: "text-risk-medium",
  rendah: "text-risk-low",
} as const;

function Highlighted({ text, ranges }: { text: string; ranges: Range[] }) {
  const parts: ReactNode[] = [];
  let position = 0;
  ranges.forEach((range, index) => {
    if (range.start > position) parts.push(text.slice(position, range.start));
    parts.push(
      <mark key={index} className="rounded bg-risk-medium-soft px-0.5 font-semibold text-foreground">
        {text.slice(range.start, range.end)}
      </mark>,
    );
    position = range.end;
  });
  parts.push(text.slice(position));
  return <p className="text-sm break-words whitespace-pre-wrap">{parts}</p>;
}

interface Checked {
  text: string;
  platform: string;
  result: AnalysisResult;
  saved: boolean;
}

function CheckPage() {
  const app = useAppState();
  const user = useCurrentUser();
  const [message, setMessage] = useState("");
  const [platform, setPlatform] = useState<string>(PLATFORMS[0]);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState<Checked | null>(null);

  if (!user) return null;
  const history = app.analyses.filter((analysis) => analysis.userId === user.id);

  function onCheck() {
    const text = message.trim();
    if (text.length < 10) {
      setError("Tempel pesan yang ingin diperiksa, minimal 10 karakter.");
      setChecked(null);
      return;
    }
    setError("");
    setChecked({ text, platform, result: analyzeMessage(text, app.rules), saved: false });
  }

  function onSave() {
    if (!user || !checked || checked.saved) return;
    saveAnalysis({
      userId: user.id,
      platform: checked.platform,
      score: checked.result.score,
      level: checked.result.level,
      ruleIds: checked.result.indicators.map((indicator) => indicator.ruleId),
      category: checked.result.category,
    });
    setChecked({ ...checked, saved: true });
    toast.success("Ringkasan hasil disimpan.");
  }

  return (
    <>
      <PageHeader
        title="Cek Pesan"
        description="Tempel pesan yang kamu terima. Pesan diperiksa di perangkatmu dan isinya tidak disimpan."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <div className="space-y-1.5">
            <Label htmlFor="message">Isi pesan</Label>
            <Textarea
              id="message"
              rows={8}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tempel pesan di sini. Samarkan kode OTP, PIN, atau kata sandi asli."
              aria-describedby={error ? "message-error" : undefined}
            />
            {error && (
              <p id="message-error" role="alert" className="text-sm text-risk-high">
                {error}
              </p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <Button
                key={example.label}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setMessage(example.text);
                  setError("");
                }}
              >
                {example.label}
              </Button>
            ))}
          </div>
          <div className="mt-4 space-y-1.5">
            <Label htmlFor="platform">Diterima lewat</Label>
            <select
              id="platform"
              className={selectClass}
              value={platform}
              onChange={(event) => setPlatform(event.target.value)}
            >
              {PLATFORMS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button type="button" onClick={onCheck}>
              <ScanSearch aria-hidden /> Periksa pesan
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setMessage("");
                setChecked(null);
                setError("");
              }}
            >
              Bersihkan
            </Button>
          </div>
        </Panel>

        <Panel aria-live="polite">
          {checked === null ? (
            <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
              <ScanSearch className="size-10 text-muted-foreground" aria-hidden />
              <p className="mt-3 text-sm text-muted-foreground">
                Hasil pemeriksaan akan tampil di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Skor indikasi</p>
                  <p className={`text-5xl font-extrabold ${SCORE_COLOR[checked.result.level]}`}>
                    {checked.result.score}
                    <span className="text-lg font-semibold text-muted-foreground">/100</span>
                  </p>
                </div>
                <LevelBadge level={checked.result.level} />
              </div>
              <p className="text-sm">{checked.result.explanation}</p>
              <p className="text-sm">
                <span className="font-semibold">Perkiraan jenis modus:</span>{" "}
                {checked.result.category}
              </p>

              <div>
                <h2 className="text-sm font-bold">
                  Ciri yang ditemukan ({checked.result.indicators.length})
                </h2>
                {checked.result.indicators.length === 0 ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tidak ada ciri penipuan umum yang ditemukan.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-2">
                    {checked.result.indicators.map((indicator) => (
                      <li
                        key={indicator.ruleId}
                        className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-lg bg-muted px-3 py-2 text-sm"
                      >
                        <span className="min-w-0">{indicator.name}</span>
                        <span className="font-bold">+{indicator.points}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 className="text-sm font-bold">Bagian yang perlu diwaspadai</h2>
                <div className="mt-2 rounded-lg border bg-background p-3">
                  <Highlighted text={checked.text} ranges={checked.result.highlights} />
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold">Yang sebaiknya kamu lakukan</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {checked.result.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </div>

              <Button type="button" variant="outline" onClick={onSave} disabled={checked.saved}>
                <Save aria-hidden /> {checked.saved ? "Ringkasan tersimpan" : "Simpan ringkasan"}
              </Button>
            </div>
          )}
        </Panel>
      </div>

      <Panel className="mt-6">
        <h2 className="text-lg font-bold">Riwayat pemeriksaan</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Hanya skor dan jenis modus yang disimpan, bukan isi pesan.
        </p>
        {history.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Belum ada ringkasan tersimpan.</p>
        ) : (
          <ul className="mt-4 divide-y">
            {history.slice(0, 8).map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    Skor {item.score} · {item.category}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.platform} · {formatDate(item.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <LevelBadge level={item.level} />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Hapus ringkasan"
                    onClick={() => {
                      deleteAnalysis(item.id);
                      toast.success("Ringkasan dihapus.");
                    }}
                  >
                    <Trash2 aria-hidden />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
