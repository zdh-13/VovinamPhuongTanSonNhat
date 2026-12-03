import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { newsArticles } from "@/data/news";
import SafeImage from "@/components/SafeImage";
import PhoneContactCard from "@/components/PhoneContactCard";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Không tìm thấy bài viết" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = newsArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/tin-tuc"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Quay lại danh sách tin tức</span>
      </Link>

      <header className="mt-6 border-b border-[#e2ddd3] pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#4f5663]">
          <span className="inline-flex items-center gap-1 rounded bg-[#eef3fa] px-2.5 py-1 font-bold text-[#0a3678]">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {article.publishedAt}
          </span>
          {article.isSample && (
            <span className="italic text-[#9a6700]">
              [Bài viết mẫu minh họa trong giai đoạn MVP]
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-bold leading-snug text-[#06214a] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-lg italic leading-relaxed text-[#4f5663]">
          {article.excerpt}
        </p>
      </header>

      <div className="my-8 overflow-hidden rounded-lg border border-[#e2ddd3] bg-white">
        <SafeImage
          src={article.coverImage}
          alt={article.coverAlt}
          width={800}
          height={450}
          className="h-auto max-h-[380px] w-full object-cover"
        />
      </div>

      <div className="space-y-5 text-base leading-relaxed text-[#181b20] sm:text-lg">
        {article.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12">
        <PhoneContactCard />
      </div>

      {relatedArticles.length > 0 && (
        <section className="mt-12 border-t border-[#e2ddd3] pt-8">
          <h2 className="text-xl font-bold text-[#06214a]">Bài viết khác</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tin-tuc/${rel.slug}`}
                className="rounded-lg border border-[#e2ddd3] bg-white p-4 transition hover:border-[#0a3678]"
              >
                <span className="text-xs font-bold text-[#0a3678]">
                  {rel.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-[#06214a]">
                  {rel.title}
                </h3>
                <p className="mt-1 text-xs text-[#4f5663]">{rel.publishedAt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
