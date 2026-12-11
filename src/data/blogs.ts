export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "membangun-sistem-monitoring-air-iot-esp32-firebase",
    title:
      "Membangun Sistem Monitoring Kekeruhan dan Level Air Real-Time dengan ESP32 & Firebase",
    excerpt:
      "Catatan teknis perancangan arsitektur IoT menggunakan sensor kekeruhan SEN0189, sensor ultrasonik tahan air JSN-SR04T, Firebase Realtime Database, dan aplikasi Android Kotlin.",
    date: "10 Desember 2026",
    readTime: "5 menit baca",
    category: "IoT & Mobile",
    content: [
      "Pemantauan kualitas dan ketersediaan air pada tandon sering kali masih dilakukan secara manual. Dalam penelitian tugas akhir ini, saya merancang sistem pemantauan jarak jauh berbasis mikrokontroler ESP32-DevKitC V4 yang terhubung ke Firebase Realtime Database dan aplikasi Android native berbasis Kotlin.",
      "Untuk membaca tingkat kekeruhan air (dalam satuan NTU), sistem menggunakan sensor turbiditas SEN0189 yang dikalibrasi untuk membedakan air jernih (< 3 NTU) dan air keruh (> 4–50 NTU). Sementara itu, ketinggian permukaan air dipantau menggunakan sensor ultrasonik tahan air JSN-SR04T yang tahan terhadap kelembapan di dalam tangki.",
      "Seluruh pembacaan sensor dikirimkan melalui koneksi Wi-Fi ke Firebase Realtime Database tanpa memerlukan server lokal tambahan. Aplikasi Android yang dibangun di Android Studio kemudian memantau perubahan data secara real-time dan mengirimkan notifikasi peringatan langsung ke pengguna ketika air mulai keruh atau volume tangki berada di batas rendah.",
    ],
  },
  {
    slug: "pengalaman-pengembangan-dashboard-finos-vuejs-tailwind",
    title:
      "Pelajaran dari Magang Frontend: Membangun Admin Dashboard Responsif dengan Vue.js & Tailwind CSS",
    excerpt:
      "Pengalaman praktik kerja lapangan di PT Renjana Sinergi Indonesia dalam mengintegrasikan antarmuka modern dengan REST API berbasis Swagger.",
    date: "28 Maret 2026",
    readTime: "4 menit baca",
    category: "Frontend Web",
    content: [
      "Selama menjalani magang sebagai Frontend Web Developer di PT Renjana Sinergi Indonesia, saya terlibat langsung dalam pengembangan antarmuka admin dashboard untuk platform Finos.id menggunakan Vite, Vue.js, Pinia, dan Tailwind CSS.",
      "Tantangan utama pada aplikasi dashboard berskala produksi adalah menjaga konsistensi komponen tabel data, validasi formulir, serta pengelolaan state lintas halaman. Dengan memanfaatkan Pinia sebagai state management dan Axios untuk komunikasi HTTP, integrasi dengan endpoint REST API yang terdokumentasi di Swagger menjadi jauh lebih terstruktur.",
      "Melalui sesi evaluasi mingguan bersama mentor, saya juga mempelajari pentingnya pembagian komponen UI yang reusable serta penerapan utility-first CSS agar tampilan tetap rapi baik di layar desktop maupun perangkat mobile.",
    ],
  },
  {
    slug: "deploy-aplikasi-laravel-lost-and-found-umnu",
    title:
      "Studi Kasus Pengembangan & Deployment Aplikasi Lost & Found Kampus Berbasis Laravel",
    excerpt:
      "Merancang sistem pelaporan barang hilang dan ditemukan untuk mahasiswa UMNU Kebumen lengkap dengan kompresi gambar otomatis dan optimasi hosting.",
    date: "5 Desember 2026",
    readTime: "4 menit baca",
    category: "Full-Stack Web",
    content: [
      "Informasi barang hilang atau ditemukan di lingkungan kampus sering tersebar di berbagai grup pesan sehingga sulit dilacak kembali. Untuk menjawab kebutuhan tersebut, saya membangun platform web Lost & Found UMNU menggunakan framework Laravel dan Tailwind CSS.",
      "Sistem ini dilengkapi pencatatan kategori barang, detail lokasi penemuan, kontak penemu, serta unggahan foto bukti. Untuk menghemat ruang penyimpanan server dan mempercepat waktu muat halaman, foto yang diunggah pengguna otomatis dikompresi dan diubah ukurannya menjadi format JPEG menggunakan ekstensi PHP GD sebelum disimpan.",
      "Pada tahap deployment di lingkungan shared hosting, penyesuaian jalur symlink storage dan konfigurasi environment produksi menjadi kunci utama agar seluruh aset gambar dan autentikasi admin berjalan lancar.",
    ],
  },
];