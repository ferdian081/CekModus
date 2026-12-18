import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, Panel, selectClass, StatusBadge } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PLATFORMS, SCAM_CATEGORIES } from "@/data/constants";
import { formatDate, formatRupiah } from "@/lib/format";
import { validateReport, type ReportErrors, type ReportForm } from "@/lib/report-form";
import { addReport, useAppState, useCurrentUser } from "@/store/store";

export const Route = createFileRoute("/_authenticated/lapor")({
  head: () => ({
    meta: [
      { title: "Lapor Kejadian — CekModus" },
      { name: "description", content: "Laporkan kejadian penipuan digital dan pantau statusnya." },
      { property: "og:title", content: "Lapor Kejadian — CekModus" },
      { property: "og:description", content: "Laporkan kejadian penipuan digital." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReportPage,
});

const EMPTY: ReportForm = {
  title: "",
  type: SCAM_CATEGORIES[0],
  platform: PLATFORMS[0],
  incidentDate: "",
  chronology: "",
  loss: "",
  hasScreenshot: false,
};

function localToday(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function FieldError({ id, text }: { id: string; text: string | undefined }) {
  if (!text) return null;
  return (
    <p id={id} role="alert" className="text-sm text-risk-high">
      {text}
    </p>
  );
}

function ReportPage() {
  const app = useAppState();
  const user = useCurrentUser();
  const [form, setForm] = useState<ReportForm>(EMPTY);
  const [errors, setErrors] = useState<ReportErrors>({});

  if (!user) return null;
  const today = localToday();
  const mine = app.reports.filter((report) => report.userId === user.id);

  function set<K extends keyof ReportForm>(key: K, value: ReportForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!user) return;
    const found = validateReport(form, today);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }
    const report = addReport({
      userId: user.id,
      title: form.title.trim(),
      type: form.type,
      platform: form.platform,
      incidentDate: form.incidentDate,
      chronology: form.chronology.trim(),
      loss: form.loss.trim() === "" ? null : Number(form.loss.trim()),
      hasScreenshot: form.hasScreenshot,
    });
    setForm(EMPTY);
    toast.success(`Laporan ${report.id} terkirim.`);
  }

  return (
    <>
      <PageHeader
        title="Lapor Kejadian"
        description="Ceritakan kejadian yang kamu alami. Laporan ini bersifat simulasi dan tidak diteruskan ke pihak berwajib."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-bold">Buat laporan baru</h2>
          <form onSubmit={onSubmit} className="mt-4 space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="title">Judul laporan</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(event) => set("title", event.target.value)}
                placeholder="Contoh: Diminta kode OTP oleh CS palsu"
                aria-invalid={errors.title !== undefined}
                aria-describedby="title-error"
              />
              <FieldError id="title-error" text={errors.title} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="type">Jenis modus</Label>
                <select
                  id="type"
                  className={selectClass}
                  value={form.type}
                  onChange={(event) => set("type", event.target.value)}
                >
                  {SCAM_CATEGORIES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="report-platform">Platform</Label>
                <select
                  id="report-platform"
                  className={selectClass}
                  value={form.platform}
                  onChange={(event) => set("platform", event.target.value)}
                >
                  {PLATFORMS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="incidentDate">Tanggal kejadian</Label>
                <Input
                  id="incidentDate"
                  type="date"
                  max={today}
                  value={form.incidentDate}
                  onChange={(event) => set("incidentDate", event.target.value)}
                  aria-invalid={errors.incidentDate !== undefined}
                  aria-describedby="incidentDate-error"
                />
                <FieldError id="incidentDate-error" text={errors.incidentDate} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="loss">Kerugian dalam rupiah (opsional)</Label>
                <Input
                  id="loss"
                  inputMode="numeric"
                  value={form.loss}
                  onChange={(event) => set("loss", event.target.value)}
                  placeholder="Contoh: 500000"
                  aria-invalid={errors.loss !== undefined}
                  aria-describedby="loss-error"
                />
                <FieldError id="loss-error" text={errors.loss} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="chronology">Kronologi</Label>
              <Textarea
                id="chronology"
                rows={5}
                value={form.chronology}
                onChange={(event) => set("chronology", event.target.value)}
                placeholder="Ceritakan urutan kejadiannya. Jangan tulis PIN, OTP, atau kata sandi."
                aria-invalid={errors.chronology !== undefined}
                aria-describedby="chronology-error"
              />
              <FieldError id="chronology-error" text={errors.chronology} />
            </div>
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary-strong"
                checked={form.hasScreenshot}
                onChange={(event) => set("hasScreenshot", event.target.checked)}
              />
              Saya punya tangkapan layar sebagai bukti
            </label>
            <Button type="submit">
              <Send aria-hidden /> Kirim laporan
            </Button>
          </form>
        </Panel>

        <Panel>
          <h2 className="text-lg font-bold">Laporan saya ({mine.length})</h2>
          {mine.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Kamu belum membuat laporan.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {mine.map((report) => (
                <li key={report.id} className="rounded-xl border p-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold break-words">{report.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {report.id} · {report.type} · {report.platform}
                      </p>
                    </div>
                    <StatusBadge status={report.status} />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Kejadian {formatDate(report.incidentDate)} · Kerugian{" "}
                    {formatRupiah(report.loss)}
                  </p>
                  {report.adminNote && (
                    <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-sm">
                      <span className="font-semibold">Catatan admin:</span> {report.adminNote}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
