import { categoryFromRules } from "@/lib/analyzer";

import { SEED_ARTICLES } from "./articles";
import { PLATFORMS, riskLevel } from "./constants";
import { SEED_PATTERNS } from "./patterns";
import { SEED_QUIZ } from "./quiz";
import { SEED_RULES } from "./rules";
import type {
  AnalysisSummary,
  AppState,
  QuizAttempt,
  Report,
  ReportStatus,
  TimelineEntry,
  User,
} from "./types";

/** Bump when the shape or the starter data changes; older saved data is replaced. */
export const DATA_VERSION = 3;

const DAY = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString();

type UserRow = [name: string, email: string, role: User["role"], city: string, joined: string];

const USER_ROWS: UserRow[] = [
  ["Admin Demo", "admin@cekmodus.demo", "admin", "Jakarta", "2026-05-02"],
  ["Sari Wulandari", "sari.wulandari@contoh.demo", "admin", "Bandung", "2026-05-10"],
  ["Dimas Pratama", "user@cekmodus.demo", "client", "Yogyakarta", "2026-06-01"],
  ["Rina Kusumawati", "rina.kusumawati@contoh.demo", "client", "Surabaya", "2026-06-08"],
  ["Budi Santoso", "budi.santoso@contoh.demo", "client", "Semarang", "2026-06-14"],
  ["Ayu Lestari", "ayu.lestari@contoh.demo", "client", "Denpasar", "2026-06-21"],
  ["Fajar Nugroho", "fajar.nugroho@contoh.demo", "client", "Malang", "2026-07-03"],
  ["Maya Anggraini", "maya.anggraini@contoh.demo", "client", "Medan", "2026-07-12"],
  ["Hendra Wijaya", "hendra.wijaya@contoh.demo", "client", "Palembang", "2026-07-25"],
  ["Putri Maharani", "putri.maharani@contoh.demo", "client", "Makassar", "2026-08-02"],
  ["Agus Setiawan", "agus.setiawan@contoh.demo", "client", "Solo", "2026-08-16"],
  ["Nadia Rahmawati", "nadia.rahmawati@contoh.demo", "client", "Bogor", "2026-08-29"],
  ["Yoga Permana", "yoga.permana@contoh.demo", "client", "Balikpapan", "2026-09-09"],
  ["Lina Marlina", "lina.marlina@contoh.demo", "client", "Pontianak", "2026-09-20"],
  ["Eko Prasetyo", "eko.prasetyo@contoh.demo", "client", "Manado", "2026-10-05"],
];

const userId = (index: number) => `u-${String(index + 1).padStart(2, "0")}`;
export const DEMO_ADMIN_ID = userId(0);
export const DEMO_CLIENT_ID = userId(2);

function seedUsers(): User[] {
  return USER_ROWS.map(([name, email, role, city, joined], index) => ({
    id: userId(index),
    name,
    email,
    role,
    city,
    active: index !== 13,
    joinedAt: `${joined}T02:00:00.000Z`,
    locked: index === 0 || index === 2,
  }));
}

type ReportRow = [
  user: number,
  title: string,
  type: string,
  platform: string,
  loss: number | null,
  status: ReportStatus,
];

const REPORT_ROWS: ReportRow[] = [
  [2, "Pesan menang undian pelanggan setia", "Hadiah Palsu", "WhatsApp", null, "terverifikasi"],
  [3, "Tawaran kerja menyukai video berbayar", "Lowongan Kerja Palsu", "Telegram", 750000, "terverifikasi"],
  [4, "Kurir mengirim file foto paket", "Kurir Paket Palsu", "WhatsApp", null, "terverifikasi"],
  [5, "Pembeli mengirim tautan konfirmasi dana", "Marketplace", "Marketplace", null, "ditolak"],
  [6, "Grup titip dana untung harian", "Investasi Mencurigakan", "Telegram", 2000000, "terverifikasi"],
  [7, "SMS akun bank akan diblokir", "Phishing", "SMS", null, "terverifikasi"],
  [2, "Telepon mengaku CS dompet digital", "Customer Service Palsu", "WhatsApp", null, "terverifikasi"],
  [8, "Diminta meneruskan kode salah kirim", "Permintaan OTP", "WhatsApp", null, "ditolak"],
  [9, "Undangan pernikahan berupa file", "Undangan APK", "WhatsApp", null, "terverifikasi"],
  [10, "Ajakan donasi ke rekening pribadi", "Donasi Palsu", "Instagram", 150000, "ditinjau"],
  [11, "Giveaway dari akun tiruan toko", "Hadiah Palsu", "Instagram", null, "terverifikasi"],
  [12, "Undangan wawancara meminta biaya tiket", "Lowongan Kerja Palsu", "Email", 450000, "ditinjau"],
  [3, "Penjual minta transfer di luar aplikasi", "Marketplace", "Marketplace", 1250000, "terverifikasi"],
  [14, "Email tagihan belanja yang tidak dikenal", "Phishing", "Email", null, "ditolak"],
  [4, "Paket tertahan dan diminta bayar bea", "Kurir Paket Palsu", "SMS", 35000, "terverifikasi"],
  [2, "Pesan perubahan tarif transfer bank", "Customer Service Palsu", "WhatsApp", null, "ditinjau"],
  [5, "Aplikasi robot trading sulit tarik dana", "Investasi Mencurigakan", "Telegram", 5000000, "ditinjau"],
  [6, "Surat tilang elektronik berupa file", "Undangan APK", "WhatsApp", null, "terverifikasi"],
  [7, "Akun teman meminta pinjaman mendadak", "Donasi Palsu", "Instagram", 500000, "ditinjau"],
  [8, "Halaman login media sosial tiruan", "Phishing", "Instagram", null, "menunggu"],
  [9, "Petugas meminta OTP untuk naik limit", "Permintaan OTP", "WhatsApp", null, "menunggu"],
  [10, "Hadiah pulsa dengan biaya aktivasi", "Hadiah Palsu", "SMS", 50000, "menunggu"],
  [2, "Tautan lacak paket yang mencurigakan", "Kurir Paket Palsu", "SMS", null, "menunggu"],
  [11, "Lowongan admin toko minta deposit", "Lowongan Kerja Palsu", "Telegram", 300000, "menunggu"],
  [12, "Akun CS palsu membalas keluhan", "Customer Service Palsu", "Instagram", null, "menunggu"],
];

const CHRONOLOGY: Record<string, string> = {
  "Hadiah Palsu":
    "Saya menerima pesan dari nomor tidak dikenal yang menyebut saya memenangkan hadiah. Pengirim meminta biaya pencairan lebih dulu dan mendesak agar segera dibayar pada hari yang sama.",
  "Lowongan Kerja Palsu":
    "Saya dihubungi dan ditawari pekerjaan paruh waktu dengan tugas ringan. Setelah menerima komisi kecil, saya diminta menyetor dana agar bisa melanjutkan tugas berikutnya.",
  "Investasi Mencurigakan":
    "Saya diundang ke sebuah grup yang menawarkan keuntungan tetap setiap hari. Anggota grup membagikan testimoni dan admin mendesak agar segera menyetor dana.",
  Marketplace:
    "Lawan transaksi mengajak berpindah ke chat pribadi dan meminta pembayaran atau pengisian data di luar aplikasi marketplace.",
  Phishing:
    "Saya menerima pesan berisi tautan yang mengarah ke halaman mirip layanan resmi. Halaman tersebut meminta saya memasukkan data login.",
  "Kurir Paket Palsu":
    "Seseorang mengaku kurir menghubungi saya terkait paket. Ia mengirim tautan atau file dan meminta saya segera membukanya.",
  "Customer Service Palsu":
    "Pihak yang mengaku layanan pelanggan menghubungi saya dan menyebut akun saya bermasalah. Ia meminta data rahasia agar akun tidak diblokir.",
  "Permintaan OTP":
    "Saya menerima kode verifikasi yang tidak saya minta. Tidak lama kemudian seseorang menghubungi dan meminta saya menyebutkan kode tersebut.",
  "Undangan APK":
    "Saya menerima file dari nomor tidak dikenal yang disebut sebagai undangan atau surat. Nama file berakhiran .apk dan pengirim meminta saya memasangnya.",
  "Donasi Palsu":
    "Saya menerima ajakan berdonasi dengan cerita yang mengharukan. Rekening tujuan atas nama pribadi dan tidak ada penjelasan penyaluran dana.",
};

const FINAL_NOTE: Record<ReportStatus, string> = {
  menunggu: "Laporan diterima dan menunggu verifikasi admin.",
  ditinjau: "Laporan sedang ditinjau oleh admin (simulasi).",
  terverifikasi: "Pola kejadian sesuai dengan modus yang sudah dikenal. Terima kasih sudah melapor.",
  ditolak: "Informasi belum cukup untuk ditinjau. Silakan kirim laporan baru dengan kronologi lebih lengkap.",
};

function seedReports(): Report[] {
  const start = Date.UTC(2026, 6, 1, 4);
  return REPORT_ROWS.map(([user, title, type, platform, loss, status], index) => {
    const created = start + index * 6 * DAY;
    const timeline: TimelineEntry[] = [
      { status: "menunggu", at: iso(created), note: FINAL_NOTE.menunggu },
    ];
    if (status !== "menunggu") {
      timeline.push({ status: "ditinjau", at: iso(created + DAY), note: FINAL_NOTE.ditinjau });
    }
    if (status === "terverifikasi" || status === "ditolak") {
      timeline.push({ status, at: iso(created + 3 * DAY), note: FINAL_NOTE[status] });
    }
    return {
      id: `CM-DEMO-${String(index + 1).padStart(3, "0")}`,
      userId: userId(user),
      title,
      type,
      platform,
      incidentDate: iso(created - DAY).slice(0, 10),
      chronology: CHRONOLOGY[type] ?? "",
      loss,
      hasScreenshot: index % 4 === 0,
      status,
      adminNote: status === "menunggu" ? "" : FINAL_NOTE[status],
      timeline,
      createdAt: iso(created),
    };
  });
}

const RULE_COMBOS: string[][] = [
  ["r-hadiah", "r-admin", "r-urgensi", "r-transfer"],
  ["r-otp", "r-blokir", "r-urgensi"],
  ["r-link", "r-blokir"],
  ["r-apk", "r-urgensi"],
  ["r-investasi", "r-transfer", "r-urgensi"],
  ["r-urgensi"],
  ["r-otp", "r-pin", "r-blokir", "r-link"],
  ["r-transfer", "r-admin"],
  [],
  ["r-hadiah", "r-link"],
];

/** Which user saved each of the 30 demo summaries (index into USER_ROWS). */
const ANALYSIS_USERS = [
  2, 3, 4, 2, 5, 6, 7, 2, 8, 9, 10, 2, 11, 12, 3, 2, 14, 4, 5, 2, 6, 7, 8, 2, 9, 10, 11, 12, 14, 2,
];

function seedAnalyses(): AnalysisSummary[] {
  const start = Date.UTC(2026, 8, 1, 6);
  return ANALYSIS_USERS.map((user, index) => {
    const ruleIds = RULE_COMBOS[index % RULE_COMBOS.length] ?? [];
    const points = SEED_RULES.filter((rule) => ruleIds.includes(rule.id)).reduce(
      (sum, rule) => sum + rule.points,
      0,
    );
    const score = Math.min(100, points);
    return {
      id: `an-${String(index + 1).padStart(2, "0")}`,
      userId: userId(user),
      platform: PLATFORMS[index % PLATFORMS.length] ?? "Lainnya",
      score,
      level: riskLevel(score),
      ruleIds,
      category: categoryFromRules(ruleIds, SEED_RULES),
      createdAt: iso(start + index * 3 * DAY),
    };
  });
}

function seedQuizAttempts(): QuizAttempt[] {
  return [
    { id: "qa-01", userId: DEMO_CLIENT_ID, score: 6, total: 10, at: "2026-11-02T08:00:00.000Z" },
    { id: "qa-02", userId: DEMO_CLIENT_ID, score: 8, total: 10, at: "2026-11-20T08:00:00.000Z" },
  ];
}

/** Fresh demonstration data. Every record here is fictional. */
export function createSeedState(): AppState {
  return {
    version: DATA_VERSION,
    users: seedUsers(),
    reports: seedReports(),
    analyses: seedAnalyses(),
    patterns: SEED_PATTERNS.map((pattern) => ({ ...pattern })),
    rules: SEED_RULES.map((rule) => ({ ...rule })),
    articles: SEED_ARTICLES.map((article) => ({ ...article })),
    quiz: SEED_QUIZ.map((question) => ({ ...question })),
    quizAttempts: seedQuizAttempts(),
    bookmarks: { [DEMO_CLIENT_ID]: ["p-01", "p-09", "p-17"] },
    sessionUserId: null,
    theme: "light",
  };
}
