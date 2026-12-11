"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, BlogPost } from "@/data/blogs";
import { ArrowLeft, BookOpen, Calendar, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogsPage() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <main className="min-h-screen max-w-6xl mx-auto pt-28 pb-20 px-4 relative z-[2]">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4">
            <span className="flex items-center gap-2">
              <ArrowLeft size={16} /> Kembali ke Beranda
            </span>
          </Button>
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold font-display text-slate-800 dark:text-white">
          Engineering Blog
        </h1>
        <p className="mt-3 text-slate-500 dark:text-zinc-400 max-w-2xl">
          Catatan teknis, studi kasus pengembangan aplikasi web, mobile, dan
          eksperimen Internet of Things (IoT).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            onClick={() => setActivePost(post)}
            className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 dark:hover:border-zinc-600 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-3">
                <span className="rounded-full bg-slate-200/80 dark:bg-zinc-800 px-3 py-1 font-medium text-slate-700 dark:text-zinc-300">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={13} /> {post.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-800 dark:text-white leading-snug group-hover:text-blue-500 transition-colors">
                {post.title}
              </h2>

              <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} /> {post.date}
              </span>
              <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-zinc-200">
                <BookOpen size={14} /> Baca Artikel
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Baca Artikel Penuh */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 p-6 sm:p-8 shadow-2xl text-zinc-100"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300 mb-2">
                  {activePost.category} • {activePost.date}
                </span>
                <h2 className="text-2xl font-bold text-white leading-snug">
                  {activePost.title}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setActivePost(null)}
                className="text-zinc-400 hover:text-white shrink-0"
              >
                <X size={20} />
              </Button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed mt-6">
              {activePost.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}