import type { Article } from "./types";

type Row = [
  slug: string,
  title: string,
  category: string,
  excerpt: string,
  readMinutes: number,
  publishedAt: string,
  body: string,
  checklist: string[],
];

const ROWS: Row[] = [
  [
    "mengenali-phishing",
    "Mengenali Phishing: Pesan yang Menyamar",
    "Pesan & Tautan",
    "Phishing adalah upaya memancing data pribadimu lewat pesan atau halaman tiruan. Begini cara mengenalinya.",
    4,
    "2026-08-04",
    `## Apa itu phishing?

Phishing adalah cara penipu “memancing” data penting seperti kata sandi, nomor kartu, atau kode OTP. Biasanya mereka menyamar sebagai bank, toko online, atau layanan yang kamu kenal, lalu mengirim pesan berisi tautan.

Tautan itu membawa ke halaman yang tampilannya mirip dengan aslinya. Saat kamu mengisi data di sana, data tersebut langsung sampai ke tangan penipu.

## Ciri-ciri yang mudah dikenali

Perhatikan alamat situsnya. Halaman tiruan sering memakai alamat yang mirip, misalnya menambah huruf, tanda hubung, atau akhiran yang tidak biasa. Pesan phishing juga cenderung mendesak, misalnya menyebut akun akan diblokir jika tidak segera bertindak.

Tanda lain adalah sapaan umum seperti “Pelanggan Yth.” tanpa menyebut namamu, serta salah ketik yang cukup banyak.

## Yang sebaiknya dilakukan

Jangan menekan tautan dari pesan yang tidak kamu harapkan. Buka aplikasi resmi atau ketik sendiri alamat situsnya. Jika terlanjur mengisi data, segera ganti kata sandi dan hubungi penyedia layanan.`,
    ["Periksa alamat situs huruf demi huruf", "Jangan login lewat tautan dari pesan", "Curigai pesan yang mendesak", "Ganti kata sandi jika terlanjur mengisi data"],
  ],
  [
    "melindungi-kode-otp",
    "Melindungi Kode OTP",
    "Keamanan Akun",
    "Kode OTP adalah kunci terakhir akunmu. Pahami mengapa kode ini tidak boleh dibagikan kepada siapa pun.",
    3,
    "2026-08-18",
    `## Mengapa OTP begitu penting?

OTP adalah kode sekali pakai yang dikirim untuk memastikan bahwa memang kamu yang sedang masuk atau bertransaksi. Selama kode itu hanya kamu yang tahu, orang lain sulit mengambil alih akunmu walaupun mereka tahu kata sandinya.

Karena itu, penipu berusaha keras membuat kamu menyebutkan kode tersebut dengan berbagai alasan.

## Alasan yang sering dipakai penipu

Ada yang mengaku petugas dan berkata perlu “verifikasi data”. Ada yang berpura-pura salah kirim kode ke nomormu. Ada pula yang menjanjikan hadiah atau kenaikan limit. Apa pun alasannya, tujuannya sama: mendapatkan kode itu.

## Aturan sederhana

Kode OTP hanya dimasukkan oleh kamu sendiri, di aplikasi atau situs resmi, untuk tindakan yang memang kamu lakukan. Jika kode datang padahal kamu tidak meminta, abaikan dan jangan teruskan kepada siapa pun.`,
    ["Jangan sebutkan OTP lewat telepon atau chat", "Abaikan kode yang tidak kamu minta", "Aktifkan PIN tambahan di aplikasi chat", "Baca isi SMS OTP: untuk transaksi apa kode itu"],
  ],
  [
    "belanja-online-dengan-aman",
    "Belanja Online dengan Aman",
    "Belanja & Transaksi",
    "Harga murah memang menggoda. Kenali cara berbelanja yang tetap aman dari penjual maupun pembeli palsu.",
    4,
    "2026-09-01",
    `## Tetap di dalam aplikasi

Marketplace menyediakan sistem pembayaran yang menahan dana sampai barang diterima. Perlindungan ini hilang begitu kamu membayar langsung ke rekening pribadi penjual.

Jika penjual mengajak pindah ke chat pribadi dengan iming-iming harga lebih murah, sebaiknya tolak dengan sopan.

## Periksa toko dan barangnya

Lihat ulasan, lama toko berdiri, dan foto dari pembeli lain. Harga yang jauh lebih murah dari pasaran patut dicurigai, apalagi untuk barang elektronik.

## Untuk penjual

Penipuan juga menyasar penjual. Pembeli palsu bisa mengirim tautan “konfirmasi pembayaran” yang meminta data kartu. Ingat, untuk menerima uang kamu tidak perlu memasukkan PIN, OTP, atau nomor kartu.`,
    ["Bayar hanya lewat sistem marketplace", "Baca ulasan dan cek umur toko", "Curigai harga yang terlalu murah", "Rekam video saat membuka paket"],
  ],
  [
    "mengenali-lowongan-kerja-palsu",
    "Mengenali Lowongan Kerja Palsu",
    "Pekerjaan & Investasi",
    "Tawaran kerja dengan gaji besar dan tugas ringan sering kali berujung permintaan setoran.",
    4,
    "2026-09-15",
    `## Polanya hampir selalu sama

Kamu dihubungi lewat chat dan ditawari pekerjaan mudah, misalnya menyukai video atau memberi ulasan. Di awal, kamu benar-benar menerima komisi kecil supaya percaya.

Setelah itu, kamu diminta melakukan “top up” atau deposit untuk membuka tugas dengan komisi lebih besar. Di sinilah kerugian terjadi.

## Tanda yang perlu diwaspadai

Perusahaan yang sah tidak meminta biaya pendaftaran, biaya seragam, tiket perjalanan, atau deposit. Waspadai juga undangan wawancara dari alamat email gratisan dan tawaran yang datang padahal kamu tidak pernah melamar.

## Cara memastikan

Cari nama perusahaan dan lihat halaman karier resminya. Hubungi kontak yang tertera di situs resmi, bukan nomor yang ada di pesan.`,
    ["Tidak ada pekerjaan sah yang meminta deposit", "Cek lowongan di situs resmi perusahaan", "Waspadai gaji besar untuk tugas ringan", "Jangan kirim foto KTP ke pihak yang belum jelas"],
  ],
  [
    "mengamankan-akun-digital",
    "Mengamankan Akun Digital",
    "Keamanan Akun",
    "Beberapa kebiasaan kecil bisa membuat akun email, media sosial, dan dompet digitalmu jauh lebih aman.",
    4,
    "2026-09-29",
    `## Kata sandi yang kuat dan berbeda

Gunakan kata sandi yang panjang dan berbeda untuk setiap akun penting. Jika satu akun bocor, akun lain tetap aman. Kalimat pendek yang mudah kamu ingat tetapi sulit ditebak orang lain lebih baik daripada tanggal lahir.

## Aktifkan verifikasi dua langkah

Dengan verifikasi dua langkah, orang yang tahu kata sandimu tetap membutuhkan kode tambahan untuk masuk. Aktifkan fitur ini terutama di email, karena email biasanya dipakai untuk mengatur ulang kata sandi akun lain.

## Periksa secara berkala

Lihat daftar perangkat yang sedang masuk ke akunmu dan keluarkan perangkat yang tidak kamu kenal. Perbarui aplikasi dan sistem HP agar celah keamanannya tertutup.`,
    ["Pakai kata sandi berbeda untuk akun penting", "Aktifkan verifikasi dua langkah", "Cek perangkat yang sedang login", "Perbarui aplikasi secara rutin"],
  ],
  [
    "bahaya-apk-mencurigakan",
    "Bahaya File APK Mencurigakan",
    "Pesan & Tautan",
    "Undangan, foto paket, atau surat tilang yang dikirim sebagai file APK bisa membuka akses ke isi HP-mu.",
    3,
    "2026-10-13",
    `## APK itu apa?

APK adalah file untuk memasang aplikasi di HP Android. Jadi, jika seseorang mengirim “foto” atau “undangan” yang berakhiran .apk, itu sebenarnya aplikasi, bukan gambar atau dokumen.

## Apa risikonya?

Aplikasi dari sumber tidak jelas bisa meminta izin membaca SMS dan notifikasi. Dengan izin itu, kode OTP yang masuk ke HP dapat terbaca oleh pihak lain tanpa kamu sadari.

## Cara melindungi diri

Pasang aplikasi hanya dari toko aplikasi resmi. Matikan pengaturan “pasang dari sumber tidak dikenal”. Jika terlanjur memasang, putuskan koneksi internet, hapus aplikasinya, dan hubungi bank atau penyedia dompet digitalmu.`,
    ["Perhatikan akhiran nama file", "Jangan pasang aplikasi dari kiriman chat", "Matikan izin pasang dari sumber tak dikenal", "Hubungi bank jika terlanjur memasang"],
  ],
  [
    "mengenali-investasi-mencurigakan",
    "Mengenali Investasi Mencurigakan",
    "Pekerjaan & Investasi",
    "Janji untung pasti dan cepat adalah tanda bahaya. Pelajari pertanyaan yang perlu diajukan sebelum menaruh uang.",
    4,
    "2026-10-27",
    `## Untung pasti itu tidak ada

Setiap investasi punya risiko. Tawaran yang menjamin keuntungan tetap setiap hari atau minggu, apalagi dalam jumlah besar, tidak masuk akal secara wajar.

## Cara kerja yang sering dipakai

Peserta awal memang menerima “keuntungan”, tetapi uang itu berasal dari setoran peserta baru. Ketika peserta baru berkurang, pembayaran berhenti dan dana sulit ditarik.

## Pertanyaan sebelum ikut

Siapa penyelenggaranya dan apakah punya izin? Dari mana keuntungannya berasal? Apakah kamu didesak segera setor atau diminta mengajak orang lain? Jika jawabannya tidak jelas, lebih baik tidak ikut.`,
    ["Periksa izin penyelenggara di otoritas resmi", "Pahami dari mana keuntungan berasal", "Jangan tergiur testimoni", "Jangan berutang untuk berinvestasi"],
  ],
  [
    "langkah-setelah-mengalami-penipuan",
    "Langkah Setelah Mengalami Penipuan",
    "Pemulihan",
    "Jika terlanjur menjadi korban, bertindak cepat dan tenang dapat membantu mengurangi kerugian.",
    4,
    "2026-11-10",
    `## Tenang, lalu bertindak cepat

Menjadi korban penipuan bisa terjadi pada siapa saja, dan itu bukan hal yang memalukan. Yang paling penting adalah bergerak cepat.

## Amankan uang dan akun

Segera hubungi bank atau penyedia dompet digital lewat saluran resmi. Jelaskan kejadiannya dan minta bantuan untuk mengamankan rekening atau akun. Ganti kata sandi dan PIN, lalu keluarkan semua perangkat yang tidak dikenal.

## Kumpulkan bukti

Simpan tangkapan layar percakapan, nomor atau akun pelaku, bukti transfer, dan tautan yang dikirim. Bukti ini dibutuhkan saat kamu melapor ke penyedia layanan maupun pihak berwenang.

## Jangan tergoda jasa “pengembalian dana”

Setelah kejadian, kadang muncul pihak yang menawarkan jasa mengembalikan uang dengan biaya tertentu. Ini sering kali penipuan lanjutan.`,
    ["Hubungi bank atau dompet digital secepatnya", "Ganti kata sandi dan PIN", "Simpan semua bukti", "Waspadai tawaran jasa pengembalian dana"],
  ],
  [
    "keamanan-transaksi-digital",
    "Keamanan Transaksi Digital",
    "Belanja & Transaksi",
    "Transfer, QR, dan dompet digital sangat praktis. Beberapa pengecekan singkat membuatnya tetap aman.",
    3,
    "2026-11-24",
    `## Cek sebelum menekan “kirim”

Sebelum mentransfer, baca kembali nama penerima yang muncul di layar. Jika nama tidak sesuai dengan orang atau toko yang kamu tuju, batalkan dulu.

## Hati-hati dengan kode QR

Saat memindai QR untuk membayar, pastikan nama penerima yang muncul memang benar. Ingat juga bahwa untuk menerima uang, kamu tidak perlu memindai QR atau memasukkan PIN.

## Jaga perangkatmu

Gunakan kunci layar, jangan simpan PIN di catatan HP, dan hindari bertransaksi memakai Wi-Fi umum yang tidak kamu kenal. Aktifkan notifikasi transaksi supaya setiap pergerakan saldo langsung diketahui.`,
    ["Baca nama penerima sebelum transfer", "Menerima uang tidak perlu PIN", "Aktifkan notifikasi transaksi", "Hindari Wi-Fi umum saat bertransaksi"],
  ],
  [
    "verifikasi-lewat-saluran-resmi",
    "Verifikasi Informasi Melalui Saluran Resmi",
    "Pemulihan",
    "Saat ragu, cara paling aman adalah memastikan langsung ke sumbernya lewat kontak yang kamu cari sendiri.",
    3,
    "2026-12-08",
    `## Jangan percaya kontak di dalam pesan

Pesan penipuan sering mencantumkan nomor telepon atau tautan “layanan pelanggan”. Kontak itu milik penipu. Karena itu, jangan gunakan kontak yang tertulis di pesan untuk memastikan kebenarannya.

## Cari kontak resmi sendiri

Gunakan nomor yang tertera di belakang kartu, di dalam aplikasi resmi, atau di situs resmi yang alamatnya kamu ketik sendiri. Di media sosial, periksa tanda akun resmi dan jumlah pengikutnya.

## Biasakan bertanya

Tidak ada salahnya bertanya kepada keluarga atau teman sebelum mengambil keputusan. Sering kali, orang lain bisa melihat kejanggalan yang kita lewatkan saat sedang panik.`,
    ["Jangan pakai nomor yang ada di pesan", "Cari kontak di aplikasi atau situs resmi", "Periksa tanda akun resmi di media sosial", "Tanyakan pendapat orang terdekat"],
  ],
];

export const SEED_ARTICLES: Article[] = ROWS.map(
  ([slug, title, category, excerpt, readMinutes, publishedAt, body, checklist], index) => ({
    id: `a-${String(index + 1).padStart(2, "0")}`,
    slug,
    title,
    category,
    excerpt,
    readMinutes,
    body,
    checklist,
    publishedAt: `${publishedAt}T03:00:00.000Z`,
  }),
);
