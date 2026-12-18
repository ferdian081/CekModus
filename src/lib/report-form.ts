export interface ReportForm {
  title: string;
  type: string;
  platform: string;
  incidentDate: string;
  chronology: string;
  loss: string;
  hasScreenshot: boolean;
}

export type ReportErrors = Partial<Record<"title" | "incidentDate" | "chronology" | "loss", string>>;

/** `today` is YYYY-MM-DD in the reporter's local time. */
export function validateReport(form: ReportForm, today: string): ReportErrors {
  const errors: ReportErrors = {};
  if (form.title.trim().length < 5) errors.title = "Judul minimal 5 karakter.";
  if (!form.incidentDate) errors.incidentDate = "Pilih tanggal kejadian.";
  else if (form.incidentDate > today) errors.incidentDate = "Tanggal kejadian tidak boleh di masa depan.";
  if (form.chronology.trim().length < 20) {
    errors.chronology = "Ceritakan kronologi minimal 20 karakter.";
  }
  if (form.loss.trim() !== "" && !/^\d+$/.test(form.loss.trim())) {
    errors.loss = "Isi kerugian dengan angka saja, tanpa titik atau koma.";
  }
  return errors;
}
