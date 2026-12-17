import type { ReportStatus, RiskLevel } from "./types";

export const SCAM_CATEGORIES = [
  "Hadiah Palsu",
  "Lowongan Kerja Palsu",
  "Investasi Mencurigakan",
  "Marketplace",
  "Phishing",
  "Kurir Paket Palsu",
  "Customer Service Palsu",
  "Permintaan OTP",
  "Undangan APK",
  "Donasi Palsu",
] as const;

export const PLATFORMS = [
  "WhatsApp",
  "SMS",
  "Email",
  "Marketplace",
  "Instagram",
  "Telegram",
  "Lainnya",
] as const;

export const ARTICLE_CATEGORIES = [
  "Pesan & Tautan",
  "Keamanan Akun",
  "Belanja & Transaksi",
  "Pekerjaan & Investasi",
  "Pemulihan",
] as const;

export const REPORT_STATUSES: ReportStatus[] = ["menunggu", "ditinjau", "terverifikasi", "ditolak"];

export const STATUS_LABEL: Record<ReportStatus, string> = {
  menunggu: "Menunggu Verifikasi",
  ditinjau: "Sedang Ditinjau",
  terverifikasi: "Terverifikasi Internal",
  ditolak: "Ditolak",
};

export const LEVEL_LABEL: Record<RiskLevel, string> = {
  rendah: "Indikasi Rendah",
  sedang: "Indikasi Sedang",
  tinggi: "Indikasi Tinggi",
};

/** 0–39 rendah, 40–69 sedang, 70–100 tinggi. */
export function riskLevel(score: number): RiskLevel {
  if (score >= 70) return "tinggi";
  if (score >= 40) return "sedang";
  return "rendah";
}

export const DEMO_ADMIN = { email: "admin@cekmodus.demo", password: "Admin123" } as const;
export const DEMO_CLIENT = { email: "user@cekmodus.demo", password: "User123" } as const;

export const SAFETY_TIPS = [
  "Kode OTP itu seperti kunci rumah. Jangan pernah dibagikan, bahkan kepada orang yang mengaku petugas.",
  "Kalau ada pesan yang membuat panik, berhenti sejenak. Penipu sering memanfaatkan rasa terburu-buru.",
  "Periksa alamat tautan sebelum membukanya. Lebih aman mengetik alamat situs resmi sendiri.",
  "Hadiah yang meminta biaya lebih dulu hampir selalu bukan hadiah sungguhan.",
  "Jangan memasang aplikasi dari file kiriman chat. Gunakan toko aplikasi resmi.",
  "Aktifkan verifikasi dua langkah di akun penting seperti email, WhatsApp, dan dompet digital.",
  "Hubungi layanan pelanggan hanya lewat nomor yang tertulis di situs atau aplikasi resmi.",
  "Ceritakan modus penipuan yang kamu temui kepada keluarga, terutama orang tua.",
] as const;

export const FAQ = [
  {
    q: "Apa itu CekModus?",
    a: "CekModus adalah prototipe edukasi yang membantu kamu mengenali ciri-ciri pesan penipuan, mempelajari berbagai modus, dan berlatih merespons dengan aman.",
  },
  {
    q: "Apakah hasil pemeriksaan pasti benar?",
    a: "Tidak. Skor dihitung dari ciri-ciri umum pada teks pesan, bukan kepastian. Skor rendah bukan jaminan aman, dan skor tinggi bukan bukti penipuan. Selalu pastikan lewat saluran resmi.",
  },
  {
    q: "Apakah pesan yang saya periksa disimpan?",
    a: "Isi pesan diperiksa langsung di perangkatmu dan tidak dikirim ke mana pun. Yang bisa disimpan hanya ringkasan hasil (skor dan indikator), itu pun jika kamu memilih menyimpannya.",
  },
  {
    q: "Apakah laporan saya diteruskan ke pihak berwajib?",
    a: "Tidak. Pelaporan di CekModus adalah simulasi untuk keperluan prototipe. Untuk kejadian nyata, hubungi bank atau penyedia layananmu dan lapor ke pihak berwenang.",
  },
  {
    q: "Apakah saya perlu membayar?",
    a: "Tidak. Semua fitur pada prototipe ini bisa dicoba gratis dengan akun demo.",
  },
  {
    q: "Bolehkah saya memasukkan kode OTP atau PIN untuk diperiksa?",
    a: "Jangan. Hapus atau samarkan kode OTP, PIN, dan kata sandi asli sebelum menempelkan pesan.",
  },
] as const;
