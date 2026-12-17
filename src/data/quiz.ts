import type { QuizQuestion, Scenario } from "./types";

type Row = [question: string, options: string[], correctIndex: number, explanation: string];

const ROWS: Row[] = [
  [
    "Seseorang yang mengaku petugas bank menelepon dan meminta kode OTP yang baru masuk ke HP-mu. Apa yang sebaiknya kamu lakukan?",
    ["Menyebutkan kodenya agar cepat selesai", "Menutup telepon dan menghubungi bank lewat nomor resmi", "Mengirim kodenya lewat chat saja", "Meminta dia menelepon lagi nanti"],
    1,
    "Petugas resmi tidak pernah meminta OTP. Tutup telepon dan hubungi nomor resmi yang tertera di kartu atau aplikasi.",
  ],
  [
    "Kamu mendapat pesan menang undian Rp50 juta dari undian yang tidak pernah kamu ikuti. Tanda apa yang paling perlu diwaspadai?",
    ["Hadiahnya besar", "Kamu diminta membayar biaya pencairan lebih dulu", "Pesannya panjang", "Ada ucapan selamat"],
    1,
    "Hadiah sungguhan tidak meminta biaya di muka. Permintaan biaya pencairan adalah ciri umum penipuan.",
  ],
  [
    "Mana cara paling aman untuk membuka situs bank?",
    ["Menekan tautan dari SMS", "Mencari di iklan mesin pencari", "Mengetik sendiri alamat resminya atau memakai aplikasi resmi", "Menekan tautan dari grup chat"],
    2,
    "Mengetik alamat resmi sendiri atau memakai aplikasi resmi mengurangi risiko masuk ke halaman tiruan.",
  ],
  [
    "Seorang “kurir” mengirim file bernama foto-paket.apk. Apa itu?",
    ["Foto paket biasa", "Dokumen resi", "File aplikasi yang bisa berbahaya", "Video pengiriman"],
    2,
    "File berakhiran .apk adalah aplikasi, bukan foto. Jangan dibuka atau dipasang.",
  ],
  [
    "Tawaran kerja paruh waktu meminta kamu “top up” dulu supaya bisa mengerjakan tugas berikutnya. Artinya?",
    ["Itu wajar untuk karyawan baru", "Ini ciri lowongan kerja palsu", "Itu tabungan karyawan", "Itu biaya pelatihan resmi"],
    1,
    "Pekerjaan yang sah tidak meminta pekerja menyetor uang agar bisa bekerja.",
  ],
  [
    "Investasi menjanjikan untung 5% per hari tanpa risiko. Bagaimana sebaiknya kamu menyikapinya?",
    ["Segera ikut sebelum kuota habis", "Ikut dengan modal kecil dulu", "Curiga, karena tidak ada investasi yang pasti untung", "Mengajak teman agar dapat bonus"],
    2,
    "Janji untung pasti dan tanpa risiko adalah tanda bahaya. Periksa izin penyelenggaranya terlebih dahulu.",
  ],
  [
    "Pembeli di marketplace mengajak pindah ke chat pribadi dan mengirim tautan “konfirmasi pembayaran”. Tindakan terbaik?",
    ["Membuka tautan dan mengisi data kartu", "Tetap bertransaksi hanya di dalam aplikasi marketplace", "Memberikan nomor rekening dan OTP", "Mengirim barang lebih dulu"],
    1,
    "Bertransaksi di dalam aplikasi resmi menjaga perlindungan pembeli dan penjual.",
  ],
  [
    "Akun temanmu tiba-tiba meminta pinjaman mendesak lewat chat. Apa langkah pertama yang tepat?",
    ["Langsung transfer karena kasihan", "Meneleponnya langsung untuk memastikan", "Meminta nomor rekeningnya", "Meneruskan pesan ke grup"],
    1,
    "Akun bisa diambil alih orang lain. Pastikan dengan menelepon langsung sebelum membantu.",
  ],
  [
    "Mana yang membantu melindungi akunmu jika kata sandi bocor?",
    ["Memakai kata sandi yang sama di semua akun", "Menuliskan kata sandi di status", "Mengaktifkan verifikasi dua langkah", "Mematikan notifikasi"],
    2,
    "Verifikasi dua langkah menambah lapisan pengaman, sehingga kata sandi saja tidak cukup untuk masuk.",
  ],
  [
    "Kamu terlanjur mengirim uang ke penipu. Apa yang sebaiknya dilakukan lebih dulu?",
    ["Diam saja karena malu", "Segera hubungi bank atau penyedia dompet digital dan simpan bukti", "Mengirim uang lagi agar dana kembali", "Menghapus semua chat"],
    1,
    "Semakin cepat melapor ke bank atau penyedia layanan, semakin besar peluang dana dapat ditahan. Simpan semua bukti.",
  ],
];

export const SEED_QUIZ: QuizQuestion[] = ROWS.map(
  ([question, options, correctIndex, explanation], index) => ({
    id: `q-${String(index + 1).padStart(2, "0")}`,
    question,
    options,
    correctIndex,
    explanation,
  }),
);

/** Fictional practice chats for Simulasi Anti-Modus. */
export const SCENARIOS: Scenario[] = [
  {
    id: "s-hadiah",
    title: "Kabar Menang Undian",
    category: "Hadiah Palsu",
    sender: "Info Undian Berkah",
    platform: "WhatsApp",
    messages: [
      "Selamat! Nomor Anda terpilih sebagai pemenang undian Rp25.000.000 🎉",
      "Untuk pencairan, mohon transfer biaya administrasi Rp350.000 hari ini juga.",
      "Jika lewat pukul 17.00, hadiah hangus.",
    ],
    question: "Apa tanggapan yang paling tepat?",
    choices: [
      { text: "Transfer biaya administrasinya agar hadiah cair.", correct: false, feedback: "Hadiah sungguhan tidak meminta biaya lebih dulu. Uang yang dikirim biasanya tidak kembali." },
      { text: "Tidak membalas, lalu memblokir nomor tersebut.", correct: true, feedback: "Tepat. Kamu tidak pernah ikut undian itu, dan permintaan biaya adalah ciri penipuan." },
      { text: "Menawar biaya administrasinya.", correct: false, feedback: "Menawar tetap berarti menanggapi. Penipu akan terus membujuk." },
    ],
    signs: ["Menang undian yang tidak pernah diikuti", "Diminta biaya administrasi", "Batas waktu yang mendesak"],
    action: "Abaikan pesan, blokir nomor, dan jangan kirim uang.",
  },
  {
    id: "s-kurir",
    title: "Kurir Mengirim File",
    category: "Kurir Paket Palsu",
    sender: "Kurir Paket",
    platform: "WhatsApp",
    messages: [
      "Siang kak, saya kurir. Paket kakak alamatnya kurang jelas.",
      "Ini fotonya ya kak, tolong dicek dulu 👉 FOTO-PAKET.apk",
      "Dibuka sekarang ya kak, saya sudah di jalan.",
    ],
    question: "Apa yang sebaiknya kamu lakukan?",
    choices: [
      { text: "Membuka file agar bisa melihat fotonya.", correct: false, feedback: "File .apk adalah aplikasi, bukan foto. Memasangnya bisa memberi akses ke SMS dan data di HP." },
      { text: "Tidak membuka file dan mengecek status paket di aplikasi belanja resmi.", correct: true, feedback: "Tepat. Status paket bisa dicek sendiri di aplikasi resmi tanpa membuka file apa pun." },
      { text: "Mengirim alamat lengkap dan nomor KTP.", correct: false, feedback: "Jangan beri data pribadi kepada nomor yang belum jelas." },
    ],
    signs: ["File berakhiran .apk", "Kurir mendesak membuka file", "Nomor tidak dikenal"],
    action: "Jangan buka file, hapus pesannya, dan cek paket lewat aplikasi resmi.",
  },
  {
    id: "s-loker",
    title: "Kerja Mudah dari Rumah",
    category: "Lowongan Kerja Palsu",
    sender: "HRD Mitra Digital",
    platform: "Telegram",
    messages: [
      "Halo! Kami butuh pekerja paruh waktu. Tugasnya hanya menyukai video, komisi Rp200.000–Rp800.000 per hari.",
      "Tugas pertama selesai, komisi Rp15.000 sudah kami kirim ya.",
      "Untuk tugas premium, silakan top up Rp500.000 dulu. Nanti dikembalikan bersama komisi 30%.",
    ],
    question: "Bagaimana kamu menanggapinya?",
    choices: [
      { text: "Berhenti dan tidak melakukan top up.", correct: true, feedback: "Tepat. Komisi kecil di awal hanya pancingan. Pekerjaan sah tidak meminta setoran." },
      { text: "Top up sekali saja untuk mencoba.", correct: false, feedback: "Setelah top up pertama, biasanya akan diminta top up lebih besar agar dana bisa ditarik." },
      { text: "Mengajak teman supaya untung bersama.", correct: false, feedback: "Mengajak teman berarti ikut menyebarkan risiko kerugian." },
    ],
    signs: ["Gaji besar untuk tugas ringan", "Komisi kecil sebagai pancingan", "Diminta top up"],
    action: "Hentikan komunikasi dan jangan setor uang.",
  },
  {
    id: "s-cs",
    title: "Layanan Pelanggan Menelepon",
    category: "Customer Service Palsu",
    sender: "CS Dompet Aman",
    platform: "WhatsApp",
    messages: [
      "Selamat sore, kami dari layanan pelanggan. Akun Anda terdeteksi bermasalah dan akan diblokir.",
      "Agar tetap aktif, mohon sebutkan kode OTP yang baru saja kami kirim.",
      "Segera ya, sistem kami menunggu 2 menit.",
    ],
    question: "Apa tanggapan yang aman?",
    choices: [
      { text: "Menyebutkan kode OTP supaya akun tidak diblokir.", correct: false, feedback: "Kode OTP adalah kunci masuk akunmu. Begitu disebutkan, akun bisa diambil alih." },
      { text: "Meminta waktu, lalu mengirim kodenya lewat chat.", correct: false, feedback: "Lewat chat maupun telepon, OTP tetap tidak boleh dibagikan." },
      { text: "Mengakhiri percakapan dan mengecek akun lewat aplikasi resmi.", correct: true, feedback: "Tepat. Layanan resmi tidak pernah meminta OTP." },
    ],
    signs: ["Ancaman akun diblokir", "Meminta kode OTP", "Tekanan waktu"],
    action: "Jangan sebutkan OTP dan hubungi layanan resmi dari dalam aplikasi.",
  },
  {
    id: "s-investasi",
    title: "Ajakan Investasi di Grup",
    category: "Investasi Mencurigakan",
    sender: "Mentor Cuan Harian",
    platform: "Telegram",
    messages: [
      "Program titip dana: profit 3% per hari, dijamin tanpa risiko 💰",
      "Member kemarin setor Rp2 juta, hari ini sudah tarik Rp2,6 juta. Buktinya ada di grup.",
      "Slot tinggal 5. Setor sekarang sebelum ditutup!",
    ],
    question: "Langkah mana yang paling bijak?",
    choices: [
      { text: "Setor sedikit dulu untuk membuktikan.", correct: false, feedback: "Hasil kecil di awal sering dipakai untuk memancing setoran lebih besar." },
      { text: "Tidak ikut, dan memeriksa izin penyelenggaranya di otoritas resmi.", correct: true, feedback: "Tepat. Janji untung pasti tanpa risiko adalah tanda bahaya." },
      { text: "Meminjam uang agar bisa setor lebih banyak.", correct: false, feedback: "Berutang untuk investasi yang tidak jelas melipatgandakan risiko." },
    ],
    signs: ["Janji untung pasti setiap hari", "Testimoni di grup", "Slot terbatas"],
    action: "Jangan setor dana dan keluar dari grup.",
  },
];
