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
      {/* Bộ lọc chuyên mục (đạt chuẩn kích thước chạm >= 44px và khoảng cách >= 8px) */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-sm font-bold text-[#06214a]">Chuyên mục:</span>
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a3678] focus-visible:ring-offset-2 ${
                active
                  ? "border-[#0a3678] bg-[#0a3678] text-white"
                  : "border-[#d4cfc4] bg-white text-[#181b20] hover:border-[#0a3678] hover:text-[#0a3678]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#e2ddd3] bg-white p-8 text-center text-[#4f5663]">
          Hiện chưa có bài viết nào trong chuyên mục “{selectedCategory}”.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col overflow-hidden rounded-lg border border-[#e2ddd3] bg-white shadow-sm transition hover:shadow-md"
            >
              <SafeImage
                src={article.coverImage}
                alt={article.coverAlt}
                width={640}
                height={400}
                className="h-52 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4f5663]">
                  <span className="rounded bg-[#eef3fa] px-2.5 py-0.5 font-bold text-[#0a3678]">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug text-[#06214a]">
                  <Link href={`/tin-tuc/${article.slug}`} className="hover:underline">
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4f5663]">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#e2ddd3] pt-3">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
                  >
                    <span>Đọc chi tiết</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {article.isSample && (
                    <span className="text-xs italic text-[#9a6700]">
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
