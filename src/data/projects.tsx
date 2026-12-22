import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            <span className="flex items-center">
              Visit Website
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </span>
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            <span className="flex items-center">
              Github
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </span>
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const textBadge = (title: string, label: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-xs font-bold">{label}</span>,
});

const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  firebase: brand("Firebase", "firebase-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  laravel: textBadge("Laravel", "LV"),
  php: textBadge("PHP", "PHP"),
  mysql: textBadge("MySQL", "SQL"),
  kotlin: textBadge("Kotlin", "KT"),
  android: textBadge("Android Studio", "AD"),
  esp32: textBadge("ESP32", "IoT"),
  cpp: textBadge("C++", "C++"),
  opencv: textBadge("OpenCV", "CV"),
  mediapipe: textBadge("MediaPipe", "MP"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "iot-water-tank",
    category: "IoT & Mobile App",
    title: "IoT Water Tank Monitoring",
    src: `${BASE_PATH}/iot-tandon/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.kotlin, PROJECT_SKILLS.android],
      backend: [
        PROJECT_SKILLS.esp32,
        PROJECT_SKILLS.cpp,
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "#",
    github: "https://github.com/syaifunnajah76-commits",
    get content() {
      return (
        <div className="pb-10">
          <TypographyP className="font-mono text-2xl text-center">
            Sistem Monitoring Kualitas &amp; Ketinggian Air Tandon Berbasis IoT
            dan Android.
          </TypographyP>
          <TypographyP className="font-mono">
            Prototipe Early Warning System (EWS) untuk memantau tingkat
            kekeruhan air (NTU) dan ketinggian volume air tandon secara
            real-time menggunakan mikrokontroler ESP32-DevKitC V4, sensor
            turbidity, dan sensor ultrasonik tahan air (JSN-SR04T).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Arsitektur Hardware &amp; Cloud Realtime
          </TypographyH3>
          <p className="font-mono mb-4">
            Data pembacaan sensor dari ESP32 dikirim langsung ke Firebase
            Realtime Database secara berkala. Dilengkapi rangkaian Logic Level
            Converter 4-channel untuk menjaga keamanan komunikasi tegangan
            antara sensor 5V dan pin ADC/GPIO ESP32 3.3V.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/iot-tandon/landing.png`,
              `${BASE_PATH}/iot-tandon/detail.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Aplikasi Android &amp; Notifikasi Peringatan Dini
          </TypographyH3>
          <p className="font-mono mb-2">
            Dibangun menggunakan Kotlin di Android Studio untuk menampilkan
            grafik status kejernihan serta persentase kapasitas air secara
            langsung, lengkap dengan push notification otomatis ketika air
            terdeteksi keruh atau volume tandon menipis.
          </p>
        </div>
      );
    },
  },
  {
    id: "lost-found-umnu",
    category: "Full-Stack Web App",
    title: "Lost & Found UMNU",
    src: `${BASE_PATH}/lost-found/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.tailwind, PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.laravel,
        PROJECT_SKILLS.php,
        PROJECT_SKILLS.mysql,
      ],
    },
    live: "http://lostfoundumnu.free.je",
    github: "https://github.com/syaifunnajah76-commits",
    get content() {
      return (
        <div className="pb-10">
          <TypographyP className="font-mono text-2xl text-center">
            Platform Pelaporan Barang Hilang &amp; Temuan Kampus (Lost &amp;
            Found UMNU).
          </TypographyP>
          <TypographyP className="font-mono">
            Aplikasi web responsif untuk memudahkan civitas akademika UMNU
            Kebumen melaporkan serta mencari barang yang hilang maupun ditemukan
            di area kampus, lengkap dengan titik koordinat lokasi, kontak
            penemu, dan verifikasi admin.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Optimasi Gambar &amp; Manajemen Dashboard
          </TypographyH3>
          <p className="font-mono mb-4">
            Menggunakan Laravel dan Tailwind CSS dengan fitur kompresi otomatis
            foto unggahan menggunakan PHP GD agar hemat penyimpanan server,
            dashboard pemantauan status barang, serta filter kategori pencarian
            yang cepat di perangkat mobile maupun desktop.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/lost-found/landing.png`,
              `${BASE_PATH}/lost-found/dashboard.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "gesture-filter-app",
    category: "Computer Vision & Python",
    title: "Real-Time Hand Gesture Filter",
    src: `${BASE_PATH}/gesture-filter/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.opencv, PROJECT_SKILLS.mediapipe],
      backend: [PROJECT_SKILLS.python],
    },
    live: "#",
    github: "https://github.com/syaifunnajah76-commits",
    get content() {
      return (
        <div className="pb-10">
          <TypographyP className="font-mono text-2xl text-center">
            Aplikasi Filter Kamera Interaktif Berbasis Deteksi Gestur Tangan.
          </TypographyP>
          <TypographyP className="font-mono">
            Aplikasi desktop berbasis Python yang mendeteksi gerakan jari dan
            segmentasi tubuh secara real-time melalui webcam menggunakan
            MediaPipe dan OpenCV untuk memicu efek visual dinamis serta audio
            otomatis.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Segmentasi Latar &amp; Efek Visual Dinamis
          </TypographyH3>
          <p className="font-mono mb-4">
            Memanfaatkan MediaPipe Selfie Segmentation dan Hand Tracking untuk
            merender efek hujan HD, partikel hati, serta lampu laser disko di
            belakang subjek tanpa menutupi tubuh pengguna, disertai pemutaran
            audio sinkron melalui Pygame.
          </p>
          <SlideShow images={[`${BASE_PATH}/gesture-filter/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "rainsense-ai",
    category: "Machine Learning & Web",
    title: "RainSense AI — Prediksi Jas Hujan",
    src: `${BASE_PATH}/rainsense-ai/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [PROJECT_SKILLS.python],
    },
    live: "https://github.com/syaifunnajah76-commits/prediksi-jashujan",
    github: "https://github.com/syaifunnajah76-commits/prediksi-jashujan",
    get content() {
      return (
        <div className="pb-10">
          <TypographyP className="font-mono">
            Dashboard analitik dan prediksi kebutuhan jas hujan di wilayah Jawa
            Barat, Jawa Tengah, dan Jawa Timur berbasis data historis mingguan
            (2021–2026) serta Google Trends menggunakan algoritma{" "}
            <strong>Random Forest Regressor</strong>.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Fitur Utama</TypographyH3>
          <ul className="font-mono mb-4 list-disc pl-5 space-y-1">
            <li>
              Ringkasan metrik puncak proyeksi, rata-rata tahunan, dan evaluasi
              model AI (R² &amp; MAE).
            </li>
            <li>
              Diagram tren historis dan proyeksi kebutuhan jas hujan interaktif
              dengan Recharts.
            </li>
            <li>
              Simulasi parameter cuaca mingguan (curah hujan, suhu, kelembapan)
              secara real-time.
            </li>
          </ul>
          <SlideShow images={[`${BASE_PATH}/rainsense-ai/landing.png`]} />
        </div>
      );
    },
  },
];

export default projects;