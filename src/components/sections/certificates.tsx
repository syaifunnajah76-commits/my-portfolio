"use client";

import React, { useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Award, ChevronDown, ChevronUp, ExternalLink, X } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

type CertificateCategory = "Semua" | "Kompetensi" | "Seminar" | "Organisasi";

type CertificateItem = {
  id: number;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, "Semua">;
  image: string;
};

const CERTIFICATES: CertificateItem[] = [
  // 1. Kompetensi & Magang (Prioritas Utama)
  {
    id: 1,
    title: "Frontend Web Developer Internship",
    issuer: "PT Renjana Sinergi Indonesia",
    category: "Kompetensi",
    image: "/assets/certificates/SYAIFUNNAJAH_SERTIFICATE RSI_page-0001.jpg",
  },
  {
    id: 2,
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    category: "Kompetensi",
    image: "/assets/certificates/sertifikat_belajar dasar pemograman web.jpg",
  },
  {
    id: 3,
    title: "Belajar Dasar Artificial Intelligence (AI)",
    issuer: "Dicoding Indonesia",
    category: "Kompetensi",
    image: "/assets/certificates/sertifikatbelajar dasar AI.jpg",
  },
  {
    id: 5,
    title: "Sertifikat TOEFL",
    issuer: "UMNU Kebumen",
    category: "Kompetensi",
    image:
      "/assets/certificates/sertifikat TOEFEL.png",
  },
  {
    id: 6,
    title: "Pelatihan Manajemen Referensi Mendeley",
    issuer: "UMNU Kebumen",
    category: "Kompetensi",
    image: "/assets/certificates/mendley sertifikat Syaifunnajah_page-0001.jpg",
  },

  // 2. Workshop, Seminar & Kuliah Umum
  {
    id: 7,
    title: "Workshop Internet of Things (IoT)",
    issuer: "Fakultas Teknik UMNU Kebumen",
    category: "Seminar",
    image: "/assets/certificates/sertifikat worksop iot.png",
  },
  {
    id: 8,
    title: "Seminar Internasional",
    issuer: "UMNU Kebumen",
    category: "Seminar",
    image: "/assets/certificates/sertifikat internasional.png",
  },
  {
    id: 9,
    title: "Studium Generale",
    issuer: "UMNU Kebumen",
    category: "Seminar",
    image: "/assets/certificates/studium generale sertifikat.jpg",
  },
  {
    id: 10,
    title: "E-Sertifikat Repnas",
    issuer: "Repnas",
    category: "Seminar",
    image: "/assets/certificates/sertifikat repnas.jpg",
  },
  {
    id: 11,
    title: "Pendidikan Politik (Dikpol)",
    issuer: "Organisasi Mahasiswa",
    category: "Seminar",
    image: "/assets/certificates/sertifikat_dikpol.jpeg",
  },
  {
    id: 12,
    title: "Sertifikat Kegiatan Akademik",
    issuer: "UMNU Kebumen",
    category: "Seminar",
    image: "/assets/certificates/21.png",
  },

  // 3. Kepanitiaan & Organisasi (BEM FT)
  {
    id: 13,
    title: "Panitia Dies Natalis BEM Fakultas Teknik",
    issuer: "BEM FT UMNU Kebumen",
    category: "Organisasi",
    image: "/assets/certificates/sertifikat diesnatalis bem ft.jpg",
  },
  {
    id: 14,
    title: "Panitia Pelatihan Teknik 2026",
    issuer: "BEM FT UMNU Kebumen",
    category: "Organisasi",
    image: "/assets/certificates/sertifikat panitia pelatihan teknik 2026.png",
  },
  {
    id: 15,
    title: "Panitia Workshop Fakultas Teknik",
    issuer: "BEM FT UMNU Kebumen",
    category: "Organisasi",
    image: "/assets/certificates/sertifikat panitia worksop.png",
  },
  {
    id: 16,
    title: "Panitia OSKMTI",
    issuer: "Himpunan / BEM FT UMNU Kebumen",
    category: "Organisasi",
    image: "/assets/certificates/panitia oskmti.png",
  },
  {
    id: 17,
    title: "Panitia Makrab Teknik Informatika 2024",
    issuer: "Teknik Informatika UMNU Kebumen",
    category: "Organisasi",
    image:
      "/assets/certificates/SERTIFIKAT PANTIA MAKRAB TI TAHUN 2024.jpg",
  },
  {
    id: 18,
    title: "Sertifikat Makrab",
    issuer: "UMNU Kebumen",
    category: "Organisasi",
    image: "/assets/certificates/SERTIFIKAT makrab Syaifun najah (1)_page-0001.jpg",
  },
];

const CATEGORIES: CertificateCategory[] = [
  "Semua",
  "Kompetensi",
  "Seminar",
  "Organisasi",
];

const CertificatesSection = () => {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>("Semua");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  const filteredCerts =
    activeCategory === "Semua"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  const visibleCerts = showAll ? filteredCerts : filteredCerts.slice(0, 6);

  return (
    <SectionWrapper id="certificates" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="certificates"
        title="Certificates"
        desc="Sertifikasi kompetensi, magang, workshop, dan pengalaman organisasi."
      />

      {/* Tab Filter Kategori */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setActiveCategory(category);
              setShowAll(false);
            }}
            className={cn(
              "rounded-full px-5 transition-all",
              activeCategory === category
                ? "font-semibold shadow-sm"
                : "bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm"
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Grid Kartu Sertifikat */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCerts.map((cert) => (
          <div
            key={cert.id}
            onClick={() => setSelectedCert(cert)}
            className="group cursor-pointer rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 dark:hover:border-zinc-600 shadow-sm flex flex-col"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-zinc-800">
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-black shadow">
                  <ExternalLink size={14} /> Lihat Sertifikat
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  <span className="flex items-center gap-1.5 truncate">
                    <Award size={14} className="text-amber-500 shrink-0" />
                    <span className="truncate">{cert.issuer}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-slate-200/70 dark:bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium">
                    {cert.category}
                  </span>
                </div>
                <h3 className="font-bold text-base text-slate-800 dark:text-zinc-100 leading-snug line-clamp-2">
                  {cert.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tombol Lihat Semua / Ringkas */}
      {filteredCerts.length > 6 && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full px-6 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md"
          >
            {showAll ? (
              <span className="flex items-center gap-2">
                <ChevronUp size={16} /> Tampilkan Lebih Sedikit
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <ChevronDown size={16} /> Lihat Semua ({filteredCerts.length}{" "}
                Sertifikat)
              </span>
            )}
          </Button>
        </div>
      )}

      {/* Modal Preview Gambar Ukuran Penuh */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-zinc-700 bg-zinc-900 p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3 gap-4">
              <div>
                <h4 className="font-bold text-white text-lg">
                  {selectedCert.title}
                </h4>
                <p className="text-xs text-zinc-400">
                  {selectedCert.issuer} • {selectedCert.category}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedCert(null)}
                className="text-zinc-400 hover:text-white shrink-0"
              >
                <X size={20} />
              </Button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-lg bg-black/40">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default CertificatesSection;