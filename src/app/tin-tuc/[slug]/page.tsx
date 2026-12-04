import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Medal, Tag } from "lucide-react";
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

  const hasAchievements =
    article.achievements && article.achievements.length > 0;

  const relatedArticles = newsArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/tin-tuc"
        className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Quay lại danh sách tin tức</span>
      </Link>

      <header className="mt-6 border-b border-[#e2e8f0] pb-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#475569]">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#eff6ff] px-3 py-1 font-semibold text-[#145BD2]">
            <Tag className="h-4 w-4" aria-hidden="true" />
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {article.publishedAt}
          </span>
          {article.isSample && (
            <span className="italic text-[#854d0e]">
              [Bài viết mẫu minh họa trong giai đoạn MVP]
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-snug text-[#145BD2] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#475569]">
          {article.excerpt}
        </p>
      </header>

      {hasAchievements ? (
        <div className="mt-8 space-y-8">
          {article.content[0] && (
            <p className="text-lg leading-relaxed text-[#0f172a]">
              {article.content[0]}
            </p>
          )}

          <section aria-label="Thành tích từng vận động viên" className="space-y-5">
            {article.achievements!.map((item) => (
              <div
                key={item.athleteName}
                className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition hover:border-[#145BD2]/40 sm:grid sm:grid-cols-12 sm:items-stretch"
              >
                <div className="overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc] sm:col-span-5 sm:border-r sm:border-b-0">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    width={720}
                    height={540}
                    className="aspect-[4/3] h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-[#f1f5f9] px-3 py-1 text-sm font-bold text-[#0f172a] ring-1 ring-inset ring-[#cbd5e1]">
                    <Medal className="h-4 w-4 text-[#145BD2]" aria-hidden="true" />
                    {item.medal}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#145BD2]">
                    {item.athleteName}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#334155]">
                    {item.eventDetail}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {article.content.slice(1).map((paragraph, index) => (
            <p key={index} className="text-lg leading-relaxed text-[#0f172a]">
              {paragraph}
            </p>
          ))}
        </div>
      ) : (
        <>
          <div className="my-8 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
            <SafeImage
              src={article.coverImage}
              alt={article.coverAlt}
              width={800}
              height={450}
              className="h-auto max-h-[380px] w-full object-cover"
            />
          </div>

          <div className="space-y-5 text-lg leading-relaxed text-[#0f172a]">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {article.gallery && article.gallery.length > 0 && (
            <section className="mt-10 border-t border-[#e2e8f0] pt-8">
              <h2 className="font-display text-2xl font-bold text-[#145BD2]">
                Hình ảnh ghi nhận tại sự kiện
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {article.gallery.map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm"
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      width={640}
                      height={420}
                      className="h-52 w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <div className="mt-12">
        <PhoneContactCard />
      </div>

      {relatedArticles.length > 0 && (
        <section className="mt-12 border-t border-[#e2e8f0] pt-8">
          <h2 className="font-display text-2xl font-bold text-[#145BD2]">
            Bài viết khác
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tin-tuc/${rel.slug}`}
                className="rounded-xl border border-[#e2e8f0] bg-white p-5 transition hover:border-[#145BD2]"
              >
                <span className="text-sm font-semibold text-[#145BD2]">
                  {rel.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#145BD2]">
                  {rel.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">{rel.publishedAt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
