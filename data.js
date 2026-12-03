/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/*
  DATA PORTOFOLIO — SATU-SATUNYA berkas yang perlu kamu ubah untuk mengganti isi.
  Semua nama, klien, dan angka di bawah ini FIKTIF (contoh). Ganti dengan datamu sendiri.
  Aturan: teks di antara tanda kutip "..." boleh diganti bebas. Jangan hapus koma, kutip, atau kurung.
  Teks bertanda {miring} akan tampil dengan huruf serif miring, mis. "Peneliti & {desainer}".
  Gambar: semua alamat gambar ada di sini (lihat PANDUAN.md bagian "Ganti gambar").
*/
window.DATA = {
  nama: "Dzikry Ardhan Afdhaluddin",
  namaPanggilan: "Dzikry",
  namaRaksasa: "Ardhan",
  kota: "Tangerang Selatan, Indonesia",
  logo: "img/logo.svg",
  foto: "img/foto-profil.jpg",
  fotoAlt: "Potret Dzikry Ardhan Afdhaluddin",
  og: "img/og.png",

  sapaan: "Halo, saya Dzikry",
  peran: "Motivator, {storyteller} & communication coach",
  lencana: { objek: "img/objek/medal.webp", teks: "Apresiasi Pegiat Literasi dari Pemprov Banten, 2026" },
  pil: ["Founder, BoostSkill.id", "Konsultan Haji dan Umroh, Almira Travel"],
  latar: "Mahasiswa {UIN Syarif Hidayatullah Jakarta} (IPK 3,60). Duta UIN Jakarta, Duta Baca Kota Tangerang Selatan, dan Duta Bahasa DKI Jakarta.",
  lead: "Saya melatih public speaking dan membawakan sesi motivasi lewat cerita, lalu menggerakkan komunitas untuk gerakan sosial dan literasi.",
  email: "dzikryardhann@gmail.com",
  tombolUrl: "https://wa.me/62895411112003?text=Halo%20Kak%20Dzikry%2C%20saya%20ingin%20berdiskusi%20soal%20bisnis%20atau%20kolaborasi.",
  tombolUtama: "Chat WhatsApp",
  tombolIkon: "whatsapp",
  sosial: [
    { nama: "LinkedIn", url: "https://www.linkedin.com/in/dzikryardhan", ikon: "linkedin" },
    { nama: "Instagram", url: "https://www.instagram.com/dzikryardhan_/", ikon: "instagram" },
    { nama: "WhatsApp", url: "https://wa.me/62895411112003", ikon: "whatsapp" },
    { nama: "Email", url: "mailto:dzikryardhann@gmail.com", ikon: "email" }
  ],

  judulKlien: "Tempat saya berkarya",
  klien: [
    { nama: "BoostSkill.id", logo: "img/logo-klien/boostskill.svg" },
    { nama: "UIN Jakarta", logo: "img/logo-klien/uin-jakarta.svg" },
    { nama: "Kemenag RI", logo: "img/logo-klien/kemenag.svg" },
    { nama: "YAKESMA", logo: "img/logo-klien/yakesma.svg" },
    { nama: "Almira Travel", logo: "img/logo-klien/almira.svg" }
  ],

  pernyataan: {
    sapa: "Kenapa cerita?",
    teks: "Orang lebih mudah belajar hal baru lewat cerita. Saya membawakannya di panggung, di kelas, dan di komunitas.",
    kiri: [{ ikon: "megafon", teks: "Public speaking" }, { ikon: "tim", teks: "Storytelling" }, { ikon: "megafon", teks: "Humas & media" }],
    kanan: [{ ikon: "grafik", teks: "Literasi" }, { ikon: "tim", teks: "Kepemimpinan organisasi" }, { ikon: "megafon", teks: "Motivasi" }]
  },

  judulKarya: "{n} kegiatan, {dari panggung ke komunitas}",
  judulRak: "Semua {n} kegiatan",
  ketRak: "Pilih satu untuk melihat ceritanya.",
  karya: [
    {
      id: "speaker", unggulan: true,
      label: "Public speaking", objek: "img/objek/paperplane.webp",
      judul: "Public speaking, {bicara dengan cerita}",
      sampul: "img/karya/speaker.svg",
      klien: "Sekolah, masjid, dan komunitas", peran: "Pembicara bersertifikat", tahun: "2025–kini",
      tag: ["Public speaking", "Motivasi", "Storytelling"],
      ringkas: "Pembicara tamu di puluhan sekolah, TK, masjid, dan lembaga pendidikan Quran di Jabodetabek.",
      tantangan: "Audiens dari berbagai usia punya cara menyimak yang berbeda.",
      dilakukan: "Saya menyesuaikan gaya bicara dan cerita untuk tiap kelompok usia, dari anak TK sampai jamaah dewasa.",
      hasil: ["Tercatat sebagai pembicara tamu di puluhan lembaga pada 2025 dan 2026.", "Bersertifikat Public Speaking dari Welldone Skills Nawara Pratama dan Kahfi BBC Motivator School."],
      statistik: [{"b": "200+", "t": "acara"}, {"b": "2", "t": "sertifikat public speaking"}],
      pelajaran: "Audiens yang berbeda butuh cerita yang berbeda."
    },
    {
      id: "boostskill", unggulan: true,
      label: "BoostSkill.id", objek: "img/objek/laptop.webp",
      judul: "BoostSkill.id, {platform belajar soft skill}",
      sampul: "img/karya/boostskill.svg",
      klien: "BoostSkill.id", peran: "Founder", tahun: "Feb 2025–kini",
      tag: ["Founder", "Pelatihan", "Soft skill"],
      ringkas: "Platform edukasi untuk pelatihan public speaking dan soft skill.",
      tantangan: "Membangun usaha pelatihan dari nol, dari program sampai keberlanjutan operasional.",
      dilakukan: "Saya merancang dan menjalankan program pelatihan, membentuk tim, mengatur sumber daya, dan menjaga operasional.",
      hasil: ["BoostSkill.id berjalan sebagai platform pelatihan public speaking dan soft skill."],
      pelajaran: "Program yang baik dimulai dari hasil belajar yang bisa diukur."
    },
    {
      id: "duta-baca", unggulan: true,
      label: "Duta Baca Tangsel", objek: "img/objek/report.webp",
      judul: "Duta Baca, {menggerakkan literasi kota}",
      sampul: "img/karya/duta-baca.svg",
      klien: "Paguyuban Duta Baca Kota Tangerang Selatan", peran: "Ketua Umum (pendiri)", tahun: "Nov 2024–kini",
      tag: ["Literasi", "Kepemimpinan", "Organisasi"],
      ringkas: "Mendirikan dan memimpin paguyuban Duta Baca Kota Tangerang Selatan.",
      tantangan: "Membangun organisasi baru dan menggerakkan minat baca di tingkat kota.",
      dilakukan: "Saya menyusun struktur organisasi, menjalankan kegiatan literasi, dan memimpin Pemilihan Duta Baca Tangerang Selatan 2025.",
      hasil: ["Lebih dari 25 kegiatan literasi dan promosi baca dijalankan di Tangerang Selatan.", "Pemilihan Duta Baca Tangerang Selatan 2025 terlaksana dari awal sampai akhir."],
      statistik: [{"b": "25+", "t": "kegiatan literasi"}, {"b": "2025", "t": "pemilihan duta baca"}],
      pelajaran: "Organisasi baru butuh struktur yang jelas sejak hari pertama."
    },
    {
      id: "humas-uin", unggulan: true,
      label: "Humas UIN Jakarta", objek: "img/objek/camera.webp",
      judul: "Humas kampus, {dari roadshow sampai podcast}",
      sampul: "img/karya/humas-uin.svg",
      klien: "Information and Public Relation Center UIN Jakarta", peran: "Public Relation", tahun: "Apr–Jul 2025",
      tag: ["Humas", "Media sosial", "Podcast"],
      ringkas: "Magang humas yang menangani roadshow sekolah, podcast, TikTok Live, dan layanan informasi.",
      tantangan: "Menjaga komunikasi kampus tetap jelas, cepat, dan menarik bagi calon mahasiswa.",
      dilakukan: "Saya presentasi di sekolah, memandu podcast, menjalankan sesi tanya jawab TikTok Live, dan menjawab pertanyaan publik.",
      hasil: ["Tim meraih dua penghargaan Humas Kemenag 2025: Pengelolaan Media Sosial Terbaik dan Pengelolaan Website Terbaik untuk PTKN."],
      statistik: [{"b": "12+", "t": "sekolah dikunjungi"}, {"b": "15+", "t": "episode podcast"}, {"b": "25+", "t": "TikTok Live tanya jawab"}, {"b": "300+", "t": "pertanyaan publik dijawab"}],
      pelajaran: "Jawaban yang cepat dan jelas membangun kepercayaan."
    },
    {
      id: "yakesma",
      label: "YAKESMA", objek: "img/objek/envelope.webp",
      judul: "Cerita yang {menggerakkan donasi}",
      sampul: "img/karya/yakesma.svg",
      klien: "YAKESMA", peran: "Storyteller dan penggalang dana", tahun: "Okt 2025–Apr 2026",
      tag: ["Storytelling", "Penggalangan dana", "Kemanusiaan"],
      ringkas: "Sesi dongeng dan motivasi di sekolah dan masjid, dengan penggalangan dana untuk Palestina.",
      tantangan: "Menyampaikan isu kemanusiaan dengan cara yang bisa dipahami audiens segala usia.",
      dilakukan: "Saya membawakan sesi storytelling dan pelatihan motivasi, lalu mengajak audiens berdonasi.",
      hasil: ["Penggalangan dana untuk Palestina mencapai target donasi."],
      statistik: [{"b": "15+", "t": "sekolah dan masjid"}],
      pelajaran: "Cerita yang jujur membuat orang mau peduli."
    },
    {
      id: "lpmq",
      label: "Lajnah Pentashihan", objek: "img/objek/gradcap.webp",
      judul: "Teliti sampai {tuntas}",
      sampul: "img/karya/lpmq.svg",
      klien: "Lajnah Pentashihan Mushaf Al-Quran Kemenag RI", peran: "Magang", tahun: "Okt 2025–Jan 2026",
      tag: ["Tashih", "Konten edukasi", "Magang"],
      ringkas: "Magang di lembaga yang memastikan ketepatan mushaf Al-Quran.",
      tantangan: "Menjaga ketepatan teknis mushaf sebelum diterbitkan dan dicetak massal.",
      dilakukan: "Saya memverifikasi akhir (tashih) Mushaf Bahriyah, membuat video monolog edukasi, dan mengikuti pelatihan modul.",
      hasil: ["Empat video monolog edukasi untuk kanal resmi lembaga."],
      statistik: [{"b": "4", "t": "video edukasi"}, {"b": "20+", "t": "modul pelatihan"}],
      pelajaran: "Ketelitian kecil menentukan mutu hasil akhir."
    },
    {
      id: "puisi-teater",
      label: "Puisi dan teater", objek: "img/objek/clapperboard.webp",
      judul: "Kata di atas {panggung}",
      sampul: "img/karya/puisi-teater.svg",
      klien: "Berbagai acara dan festival", peran: "Pembaca puisi, aktor, sutradara teater", tahun: "2022–2025",
      tag: ["Puisi", "Akting", "Teater"],
      ringkas: "Membaca puisi, bermain monolog, dan menyutradarai teater di berbagai acara.",
      tantangan: "Membawa kata-kata agar hidup di depan penonton.",
      dilakukan: "Saya tampil sebagai pembaca puisi, aktor, dan sutradara teater, dari acara kampus sampai perpustakaan nasional.",
      hasil: ["Tampil di acara seperti TEDx UIN Jakarta dan EXPOSE UIN Jakarta.", "Membaca puisi di Perpustakaan Nasional RI pada 2025."],
      pelajaran: "Penonton menangkap rasa sebelum kata."
    },
    {
      id: "prestasi",
      label: "Lomba dan prestasi", objek: "img/objek/medal.webp",
      judul: "Juara di {berbagai ajang}",
      sampul: "img/karya/prestasi.svg",
      klien: "Tingkat kampus sampai nasional", peran: "Peserta lomba", tahun: "2020–2026",
      tag: ["Pidato Arab", "Baca puisi", "Lomba"],
      ringkas: "Juara pidato bahasa Arab, baca puisi, dan bakat di tingkat kampus sampai nasional.",
      tantangan: "Tampil percaya diri di depan juri dalam bahasa dan format yang berbeda.",
      dilakukan: "Saya berlatih pidato Arab dan baca puisi, lalu mengikuti lomba dari tingkat kampus sampai nasional.",
      hasil: ["Mei 2026: apresiasi pegiat literasi dari Pemerintah Provinsi Banten dan Pemkot Tangerang Selatan, diterima di Kantor Gubernur Banten.", "2024: Juara 2 Baca Puisi PGMI Festival UNUGIRI (nasional).", "2023: Juara 1 Baca Puisi Open Championship Tournament (nasional); Juara 2 Pidato Arab Gebyar Nawawi (nasional).", "2022: Juara 1 Pidato Arab Sharia Law Expo UIN Jakarta."],
      statistik: [{"b": "1", "t": "Juara 1 nasional, 2023"}, {"b": "2024", "t": "Student Achievement Award UIN Jakarta"}],
      pelajaran: "Latihan konsisten mengalahkan bakat saja."
    }
  ],

  judulOrganisasi: "Memimpin {tim dan komunitas}",
  ketOrganisasi: "Dari ketua OSIS sampai ketua umum paguyuban, saya belajar memimpin lewat komunikasi, media, dan pengembangan anggota.",
  organisasi: [
    { peran: "Ketua Umum (pendiri)", nama: "Paguyuban Duta Baca Kota Tangerang Selatan", periode: "Nov 2024–kini", ket: "25+ kegiatan literasi dan Pemilihan Duta Baca Tangerang Selatan 2025." },
    { peran: "Founder", nama: "BoostSkill.id", periode: "Feb 2025–kini", ket: "Platform pelatihan public speaking dan soft skill." },
    { peran: "Koordinator Kelas Minat dan Bakat", nama: "Lembaga Dakwah Kampus (LDK) Syahid", periode: "Jan 2025–Feb 2026", ket: "25 sesi, 5 kelas, 600+ peserta. Juga Ketua Syahid Career Community untuk 200+ anggota." },
    { peran: "Wakil Menteri Hubungan dan Pengembangan", nama: "FRESH (Fatahillah Researchers for Science and Humanity)", periode: "Nov 2022–Jan 2026", ket: "Membangun kemitraan dan menjaga citra publik organisasi." },
    { peran: "Kepala Media dan Humas", nama: "Abqory Arabic Debate Club", periode: "Sep 2023–Agu 2025", ket: "Memimpin tim media dan liputan acara." },
    { peran: "Kepala Kementerian Komunikasi dan Informasi", nama: "HMI Komfakdisa", periode: "Nov 2023–kini", ket: "Memimpin strategi komunikasi dan media digital." },
    { peran: "Ketua Departemen Pemberdayaan Minat dan Bakat", nama: "IMAH BARAYA (Ikatan Mahasiswa Bandung Raya)", periode: "Des 2023–kini", ket: "" },
    { peran: "Wakil Ketua Divisi Pemberdayaan SDM", nama: "Tjokronesia Education", periode: "Mar 2024–kini", ket: "" },
    { peran: "Brand Ambassador", nama: "Negeri Kami (komunitas literasi)", periode: "Agu 2023–kini", ket: "" },
    { peran: "Staf Media Sosial", nama: "Taman Baca Masyarakat Kolong Ciputat", periode: "Jun 2023–Agu 2024", ket: "" },
    { peran: "Staf Kemitraan", nama: "Komunitas Narasi Jabodetabek", periode: "Agu 2023–Agu 2024", ket: "" },
    { peran: "Ketua OSIS", nama: "Al-Waasim International Islamic Boarding School", periode: "Jul 2020–Jun 2021", ket: "" }
  ],

  panggung: {
    judul: "Dari {puluhan panggung}",
    angka: "200+",
    satuan: "acara",
    ket: "Pembicara tamu, MC, pendongeng, dan pembaca puisi di sekolah, masjid, kampus, dan komunitas.",
    poin: [
      { b: "70+", t: "lembaga mengundang saya sebagai pembicara tamu pada 2025 dan 2026" },
      { b: "25+", t: "penampilan puisi, monolog, dan teater pada 2022 sampai 2025" }
    ],
    sorot: "Terbaru: Forsema 3.0 dan PBAK FST UIN Jakarta 2026 (Literasi Digital). Sebelumnya antara lain Sekolah Murid Merdeka BSD, Kampoeng Tahfizh, SMKN 6 Tangerang Selatan, TEDx UIN Jakarta, dan Perpustakaan Nasional RI.",
    foto: [
      { src: "img/panggung/forsema-1.jpg", alt: "Dzikry berbicara di Forsema 3.0 UIN Jakarta" },
      { src: "img/panggung/pbak-fst.jpg", alt: "Dzikry mengisi sesi literasi digital di PBAK FST UIN Jakarta 2026" },
      { src: "img/panggung/forsema-2.jpg", alt: "Dzikry mengajak peserta Forsema 3.0 berinteraksi" },
      { src: "img/panggung/forsema-4.jpg", alt: "Dzikry di atas panggung Forsema 3.0" },
      { src: "img/panggung/forsema-3.jpg", alt: "Dzikry membawakan sesi di Forsema 3.0" },
      { src: "img/panggung/forsema-5.jpg", alt: "Dzikry menyampaikan materi di Forsema 3.0" }
    ],
    tautan: { teks: "Lihat lebih banyak di Instagram", url: "https://www.instagram.com/dzikryardhan_/" }
  },

  judulAngka: "Angka yang {bisa dicek}",
  ketAngka: "Semua angka tercantum di CV dan Instagram saya. Silakan tanyakan.",
  angka: [
    { nilai: "2", satuan: "penghargaan", ket: "Humas Kemenag 2025 bersama tim: Pengelolaan Media Sosial Terbaik dan Pengelolaan Website Terbaik untuk PTKN.", sumber: "Humas UIN Jakarta", sumberKet: "Public Relation, Apr–Jul 2025" },
    { nilai: "600+", satuan: "peserta", ket: "Peserta kelas minat dan bakat: 25 sesi di 5 kelas dalam satu bulan.", sumber: "Lembaga Dakwah Kampus Syahid", sumberKet: "Koordinator Kelas Minat dan Bakat, 2025–2026" },
    { nilai: "25+", satuan: "kegiatan literasi", ket: "Kegiatan promosi baca yang saya jalankan di Tangerang Selatan.", sumber: "Paguyuban Duta Baca", sumberKet: "Ketua Umum, 2024–kini" }
  ],

  judulCara: "Dari ide {sampai panggung}",
  cara: [
    { judul: "Kenali", ket: "Saya pahami dulu siapa audiensnya dan apa yang ingin mereka bawa pulang.", objek: "img/objek/cylinder.webp" },
    { judul: "Rangkai", ket: "Materi saya bungkus jadi cerita yang dekat dengan keseharian audiens.", objek: "img/objek/swatches.webp" },
    { judul: "Bawakan", ket: "Saya hadir sepenuh hati, lalu mengajak audiens ikut terlibat.", objek: "img/objek/paperplane.webp" }
  ],

  judulTentang: "Dari panggung {ke komunitas}",
  tentang: [
    "Saya Dzikry Ardhan Afdhaluddin, motivator, storyteller, dan communication coach. Saya belajar Studi Islam dan Sastra Arab di UIN Syarif Hidayatullah Jakarta, dan menjadi Duta UIN Jakarta 2024.",
    "Lewat BoostSkill.id saya melatih public speaking dan soft skill. Di luar itu saya aktif di gerakan literasi dan kemanusiaan, termasuk penggalangan dana untuk Palestina."
  ],
  pengalaman: [
    { peran: "Konsultan Haji dan Umroh", tempat: "Almira Travel", mulai: "Jun 2026", selesai: "Kini" },
    { peran: "Storyteller dan Penggalang Dana", tempat: "YAKESMA", mulai: "Okt 2025", selesai: "Apr 2026" },
    { peran: "Magang Pentashihan Mushaf", tempat: "LPMQ Kemenag RI", mulai: "Okt 2025", selesai: "Jan 2026" },
    { peran: "Public Relation", tempat: "Humas UIN Jakarta", mulai: "Apr 2025", selesai: "Jul 2025" },
    { peran: "Founder", tempat: "BoostSkill.id", mulai: "Feb 2025", selesai: "Kini" },
    { peran: "Ketua Umum", tempat: "Duta Baca Tangsel", mulai: "Nov 2024", selesai: "Kini" },
    { peran: "Mahasiswa S1 Studi Islam dan Sastra Arab", tempat: "UIN Syarif Hidayatullah Jakarta", mulai: "2022", selesai: "2026" }
  ],

  judulAjak: "Punya acara? {Yuk ngobrol!}",
  ketAjak: "Untuk bisnis dan kolaborasi, chat WhatsApp paling cepat sampai ke saya.",
  tombolAjak: "Chat WhatsApp"
};
