import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Newspaper,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { clubConfig } from "@/data/club-config";
import { martialClasses } from "@/data/classes";
import { newsArticles } from "@/data/news";
import PhoneContactCard from "@/components/PhoneContactCard";
import SafeImage from "@/components/SafeImage";

export default function HomePage() {
  const featuredClasses = martialClasses.slice(0, 3);
  const latestArticles = newsArticles.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b-4 border-[#c99710] bg-[#06214a] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5b82e]/50 bg-[#0a3678] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#e5b82e]">
              <span>Vovinam — Việt Võ Đạo</span>
            </div>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {clubConfig.name}
            </h1>
            <p className="mt-3 text-xl font-bold italic text-[#e5b82e] sm:text-2xl">
              “{clubConfig.tagline}”
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Điểm sinh hoạt và rèn luyện Vovinam dành cho thiếu nhi, học sinh,
              sinh viên và người đi làm (từ 6–35 tuổi) tại Phường Tân Sơn Nhất.
              Tra cứu thông tin lớp học, lịch tập và liên hệ trực tiếp qua điện
              thoại để được tư vấn nhập môn.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/lop-hoc"
                className="inline-flex items-center gap-2 rounded bg-[#e5b82e] px-5 py-3 text-base font-bold text-[#06214a] shadow transition hover:bg-[#f2ca4b]"
              >
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span>Xem lớp học & Lịch tập</span>
              </Link>

              {clubConfig.officialPhone ? (
                <a
                  href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded border border-[#e5b82e] bg-[#0a3678] px-5 py-3 text-base font-bold text-white transition hover:bg-[#0e4596]"
                >
                  <Phone className="h-5 w-5 text-[#e5b82e]" aria-hidden="true" />
                  <span>
                    Gọi tư vấn: {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </span>
                </a>
              ) : (
                <Link
                  href="/lien-he"
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-[#0a3678] px-5 py-3 text-base font-bold text-white transition hover:border-[#e5b82e] hover:text-[#e5b82e]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Thông tin liên hệ CLB</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border-2 border-[#e5b82e]/60 bg-[#0a3678] shadow-xl">
              <SafeImage
                src="/images/hero-banner.svg"
                alt="Minh họa tinh thần Vovinam Phường Tân Sơn Nhất"
                width={800}
                height={450}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tinh thần & Giá trị cốt lõi Vovinam */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#9a6700]">
              Bản sắc Võ Việt
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#06214a] sm:text-3xl">
              Tinh thần & Giá trị Vovinam – Việt Võ Đạo
            </h2>
          </div>
          <Link
            href="/gioi-thieu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
          >
            <span>Tìm hiểu lịch sử & hệ thống đai</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-md bg-[#eef3fa] p-2.5 text-[#0a3678]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#06214a]">
              Cương nhu phối triển
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
              Kết hợp hài hòa giữa đòn thế cương quyết mạnh mẽ và sự uyển chuyển,
              linh hoạt của hình tượng cây tre Việt Nam trong tự vệ và đối luyện.
            </p>
          </article>

          <article className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-md bg-[#fef9e7] p-2.5 text-[#9a6700]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#06214a]">
              Cách mạng tâm thân
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
              Rèn luyện thân thể khỏe mạnh, dẻo dai song song với tu dưỡng đạo đức,
              tính kỷ luật, sự khiêm nhường và bản lĩnh vượt qua thử thách.
            </p>
          </article>

          <article className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-md bg-[#eef3fa] p-2.5 text-[#0a3678]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#06214a]">
              Sống cho mình, giúp cho mọi người
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
              Xây dựng môi trường tập luyện lành mạnh, tôn sư trọng đạo, gắn kết
              đồng môn và lan tỏa tinh thần thượng võ trong cộng đồng địa phương.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Các lớp học nổi bật */}
      <section className="border-y border-[#e2ddd3] bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#9a6700]">
                Chương trình tập luyện
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#06214a] sm:text-3xl">
                Các lớp Vovinam theo độ tuổi
              </h2>
            </div>
            <Link
              href="/lop-hoc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
            >
              <span>Xem tất cả lớp học & lịch tập</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredClasses.map((cls) => (
              <article
                key={cls.id}
                className="flex flex-col justify-between rounded-lg border border-[#e2ddd3] bg-[#faf8f4] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#0a3678] px-2.5 py-0.5 text-xs font-bold text-white">
                      {cls.ageRange}
                    </span>
                    <span
                      className={`rounded px-2.5 py-0.5 text-xs font-bold ${
                        cls.status === "Đang chiêu sinh"
                          ? "bg-emerald-100 text-emerald-800"
                          : cls.status === "Sắp khai giảng"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#06214a]">
                    {cls.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
                    {cls.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#e2ddd3] pt-3 text-xs text-[#4f5663]">
                  <p className="font-bold text-[#181b20]">{cls.scheduleSummary}</p>
                  {cls.isSample && (
                    <p className="mt-1 italic text-[#9a6700]">
                      [Dữ liệu mẫu minh họa — Chờ xác nhận lịch chính thức]
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tin tức & Thư viện */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#9a6700]">
              Cập nhật hoạt động
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#06214a] sm:text-3xl">
              Tin tức & Kiến thức Võ đạo
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
            >
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              <span>Tất cả tin tức</span>
            </Link>
            <Link
              href="/thu-vien"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Thư viện hình ảnh</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col overflow-hidden rounded-lg border border-[#e2ddd3] bg-white shadow-sm transition hover:shadow-md"
            >
              <SafeImage
                src={article.coverImage}
                alt={article.coverAlt}
                width={640}
                height={400}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4f5663]">
                  <span className="font-bold text-[#0a3678]">{article.category}</span>
                  <span>{article.publishedAt}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#06214a]">
                  <Link href={`/tin-tuc/${article.slug}`} className="hover:underline">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm text-[#4f5663]">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between pt-2">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0a3678] hover:underline"
                  >
                    <span>Đọc bài viết</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {article.isSample && (
                    <span className="text-[11px] italic text-[#9a6700]">
                      [Bài viết mẫu]
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Khu vực Liên hệ qua điện thoại */}
      <section className="border-t border-[#e2ddd3] bg-[#06214a] py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#e5b82e] sm:text-3xl">
              Tìm hiểu & Đăng ký tập luyện trực tiếp qua điện thoại
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
              Trang web không sử dụng biểu mẫu thu thập dữ liệu cá nhân. Quý phụ
              huynh và học viên có nhu cầu tìm hiểu lớp học vui lòng gọi điện
              trực tiếp để được giải đáp nhanh chóng.
            </p>
          </div>
          <div className="mt-6">
            <PhoneContactCard variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
