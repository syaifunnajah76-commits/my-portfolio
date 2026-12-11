"use client";

import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Palette,
  Users,
} from "lucide-react";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="about"
        title="About Me"
        desc="Mengenal lebih dekat latar belakang, fokus keahlian, dan perjalanan saya di dunia teknologi."
      />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Kartu Profil & Bio Singkat */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-20 w-20 rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-zinc-700 shrink-0">
              <img
                src="/assets/profile.png"
                alt="Syaifunnajah"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Syaifunnajah
              </h3>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Junior Developer & IoT Enthusiast
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                <MapPin size={14} className="text-rose-500 shrink-0" />
                <span>Kebumen, Jawa Tengah, Indonesia</span>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed mb-4">
            Saya adalah mahasiswa S1{" "}
            <span className="font-semibold text-slate-800 dark:text-white">
              Teknik Informatika di Universitas Ma&apos;arif Nahdlatul Ulama
              (UMNU) Kebumen
            </span>{" "}
            yang memiliki ketertarikan kuat pada pengembangan perangkat lunak
            modern, integrasi Internet of Things (IoT), serta desain visual.
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            Berpengalaman mengembangkan antarmuka web berbasis{" "}
            <span className="font-medium text-slate-800 dark:text-zinc-200">
              Vue.js, Laravel, dan Tailwind CSS
            </span>
            , aplikasi mobile Android dengan{" "}
            <span className="font-medium text-slate-800 dark:text-zinc-200">
              Kotlin
            </span>
            , hingga purwarupa sistem pemantauan berbasis mikrokontroler{" "}
            <span className="font-medium text-slate-800 dark:text-zinc-200">
              ESP32 & Firebase
            </span>
            .
          </p>

          {/* Statistik Ringkas */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                Web & App
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Full-Stack & Android
              </p>
            </div>
            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                IoT & AI
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                ESP32 & OpenCV
              </p>
            </div>
            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                Creative
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Design & Motion
              </p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pendidikan, Pengalaman & Bidang Fokus */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Pendidikan & Pengalaman */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                  <GraduationCap size={20} />
                </div>
                <h4 className="font-bold text-base text-slate-800 dark:text-white">
                  Pendidikan
                </h4>
              </div>
              <p className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                S1 Teknik Informatika
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Universitas Ma&apos;arif Nahdlatul Ulama (UMNU) Kebumen
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2 leading-relaxed">
                Fokus pada rekayasa perangkat lunak, pengolahan data, serta
                penelitian skripsi sistem pemantauan kualitas dan level air
                berbasis IoT.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Briefcase size={20} />
                </div>
                <h4 className="font-bold text-base text-slate-800 dark:text-white">
                  Pengalaman Magang
                </h4>
              </div>
              <p className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                Frontend Web Developer (PKL)
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                PT Renjana Sinergi Indonesia • Jan – Mar 2026
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2 leading-relaxed">
                Mengembangkan antarmuka admin dashboard Finos.id menggunakan
                Vue.js, Vite, Tailwind CSS, serta integrasi REST API.
              </p>
            </div>
          </div>

          {/* 4 Pilar Keahlian */}
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 shadow-sm">
            <h4 className="font-bold text-base text-slate-800 dark:text-white mb-4">
              Apa yang Saya Kerjakan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 mt-0.5">
                  <Code2 size={18} />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                    Web & Mobile Development
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Membangun aplikasi web responsif (Vue.js, Laravel, Next.js)
                    dan aplikasi Android native menggunakan Kotlin.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500 shrink-0 mt-0.5">
                  <Cpu size={18} />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                    IoT & Computer Vision
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Integrasi sensor dengan mikrokontroler ESP32 dan deteksi
                    gestur real-time berbasis Python, OpenCV, & MediaPipe.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500 shrink-0 mt-0.5">
                  <Palette size={18} />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                    Graphic Design & Motion
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Perancangan identitas visual, poster acara, dan animasi
                    motion graphics menggunakan Canva & After Effects.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500 shrink-0 mt-0.5">
                  <Users size={18} />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-zinc-200">
                    Organisasi & Kepemimpinan
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Aktif di jajaran pengurus BEM Fakultas Teknik UMNU Kebumen,
                    mengkoordinasikan pelatihan teknis dan event kampus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;