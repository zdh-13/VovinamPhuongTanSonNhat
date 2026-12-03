"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsArticle, NewsCategory } from "@/data/news";
import SafeImage from "@/components/SafeImage";

interface NewsListClientProps {
  articles: NewsArticle[];
}

const categories: Array<"Tất cả" | NewsCategory> = [
  "Tất cả",
  "Hoạt động CLB",
  "Thông báo",
  "Kiến thức Võ đạo",
  "Sự kiện & Thi đấu",
];

export default function NewsListClient({ articles }: NewsListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Tất cả" | NewsCategory>(
    "Tất cả"
  );

  const filtered =
    selectedCategory === "Tất cả"
      ? articles
      : articles.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Bộ lọc chuyên mục */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-base font-bold text-[#145BD2]">Chuyên mục:</span>
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-base font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2 ${
                active
                  ? "border-[#145BD2] bg-[#145BD2] text-white"
                  : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#145BD2] hover:text-[#145BD2]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-8 text-center text-base text-[#475569]">
          Hiện chưa có bài viết nào trong chuyên mục “{selectedCategory}”.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="overflow-hidden border-b border-[#e2e8f0]">
                <SafeImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  width={640}
                  height={400}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-sm text-[#475569]">
                  <span className="rounded bg-[#eff6ff] px-2.5 py-0.5 font-semibold text-[#145BD2]">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#145BD2]">
                  <Link href={`/tin-tuc/${article.slug}`} className="hover:text-[#145BD2] hover:underline">
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2.5 flex-1 text-base leading-relaxed text-[#334155]">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#e2e8f0] pt-3">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold text-[#145BD2] hover:underline"
                  >
                    <span>Đọc chi tiết</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {article.isSample && (
                    <span className="text-sm italic text-[#854d0e]">
                      [Bài viết mẫu]
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
