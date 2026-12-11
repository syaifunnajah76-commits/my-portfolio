"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name.trim() || "Subscriber Newsletter",
          email: email.trim(),
          message: `Permintaan berlangganan Newsletter portofolio dari email: ${email.trim()}`,
        }),
      });

      if (!res.ok) throw new Error("Gagal mendaftar");

      setStatus("success");
      setFeedback(
        "Terima kasih! Email Anda telah terdaftar untuk pembaruan proyek dan artikel terbaru."
      );
      setEmail("");
      setName("");
    } catch {
      setStatus("error");
      setFeedback("Terjadi kendala saat mendaftar. Silakan coba lagi nanti.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] w-full max-w-2xl mx-auto pt-28 pb-20 px-4 flex flex-col justify-center relative z-[2]">
      <div className="mb-4">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <span className="flex items-center gap-2">
              <ArrowLeft size={16} /> Kembali ke Beranda
            </span>
          </Button>
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md p-6 sm:p-10 shadow-xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 mb-4">
          <Sparkles size={14} />
          <span>Developer Notes &amp; Updates</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 dark:text-white leading-tight">
          Berlangganan Newsletter
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Dapatkan rangkuman berkala seputar rilis proyek open-source,
          eksperimen IoT &amp; Computer Vision, serta catatan pengembangan Web
          &amp; Mobile langsung di kotak masuk Anda. Tanpa spam.
        </p>

        {status === "success" ? (
          <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 flex items-start gap-3 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm sm:text-base">
                Berhasil Berlangganan!
              </p>
              <p className="text-xs sm:text-sm mt-1 opacity-90">{feedback}</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="mt-8 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-2">
                Nama Panggilan (Opsional)
              </label>
              <input
                type="text"
                placeholder="Contoh: Budi"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-2">
                Alamat Email *
              </label>
              <div className="flex items-center gap-3 w-full h-11 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail size={16} className="text-zinc-400 shrink-0" />
                <input
                  type="email"
                  required
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-full bg-transparent text-sm text-slate-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
                />
              </div>
            </div>

            {status === "error" && (
              <p className="text-xs text-rose-500 font-medium">{feedback}</p>
            )}

            <Button
              type="submit"
              disabled={status === "loading"}
              className="w-full h-11 rounded-xl font-semibold"
            >
              <span className="flex items-center justify-center gap-2">
                <Send size={16} />
                {status === "loading"
                  ? "Mendaftarkan..."
                  : "Subscribe Sekarang"}
              </span>
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}