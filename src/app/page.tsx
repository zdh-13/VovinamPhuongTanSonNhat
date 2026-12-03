import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  Newspaper,
  Phone,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import { clubConfig, vovinamBeltSystem } from "@/data/club-config";
import { martialClasses } from "@/data/classes";
import { newsArticles } from "@/data/news";
import PhoneContactCard from "@/components/PhoneContactCard";
import SafeImage from "@/components/SafeImage";

export default function HomePage() {
  const featuredClasses = martialClasses.slice(0, 3);
  const latestArticles = newsArticles.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section — Bố cục bất đối xứng kết hợp lưới họa tiết Võ đạo */}
      <section className="bg-martial-grid relative overflow-hidden border-b-4 border-[#c99710] bg-gradient-to-br from-[#041836] via-[#072657] to-[#0a3678] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5b82e]/50 bg-[#041836]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#e5b82e] shadow-sm">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vovinam — Việt Võ Đạo</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {clubConfig.name}
            </h1>

            <p className="mt-4 border-l-4 border-[#e5b82e] pl-4 text-xl font-bold italic text-[#e5b82e] sm:text-2xl">
              “{clubConfig.tagline}”
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Điểm sinh hoạt và rèn luyện Vovinam dành cho thiếu nhi, học sinh,
              sinh viên và người đi làm (từ 6–35 tuổi) tại Phường Tân Sơn Nhất.
              Tra cứu thông tin lớp học, lịch tập và liên hệ trực tiếp qua điện
              thoại để được tư vấn nhập môn.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/lop-hoc"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#e5b82e] px-6 py-3.5 text-base font-bold text-[#041836] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f2ca4b]"
              >
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span>Xem lớp học & Lịch tập</span>
              </Link>

              {clubConfig.officialPhone ? (
                <a
                  href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 rounded-md border border-[#e5b82e] bg-[#041836]/80 px-6 py-3.5 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a3678]"
                >
                  <Phone className="h-5 w-5 text-[#e5b82e]" aria-hidden="true" />
                  <span>
                    Gọi tư vấn:{" "}
                    {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </span>
                </a>
              ) : (
                <Link
                  href="/lien-he"
                  className="inline-flex items-center gap-2.5 rounded-md border border-white/35 bg-[#041836]/60 px-6 py-3.5 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e5b82e] hover:text-[#e5b82e]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Thông tin liên hệ CLB</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl border border-[#e5b82e]/50 bg-[#041836]/80 p-2.5 shadow-2xl">
              <div className="overflow-hidden rounded-lg border border-white/10">
                <SafeImage
                  src="/images/hero-banner.svg"
                  alt="Minh họa tinh thần Vovinam Phường Tân Sơn Nhất"
                  width={800}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-slate-300">
                <span className="font-bold text-[#e5b82e]">
                  Cương nhu phối triển
                </span>
                <span>Phường Tân Sơn Nhất</span>
              </div>
            </div>
          </div>
        </div>

        {/* Thanh điểm nhấn nhanh */}
        <div className="border-t border-white/10 bg-[#041836]/80 backdrop-blur-sm">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
            <div className="px-4 py-4 text-center">
              <p className="text-lg font-bold text-[#e5b82e] sm:text-xl">
                Từ 1938
              </p>
              <p className="text-xs text-slate-300">Truyền thống Việt Võ Đạo</p>
            </div>
            <div className="px-4 py-4 text-center">
              <p className="text-lg font-bold text-[#e5b82e] sm:text-xl">
                6 – 35 tuổi
              </p>
              <p className="text-xs text-slate-300">Phân lớp theo độ tuổi</p>
            </div>
            <div className="px-4 py-4 text-center">
              <p className="text-lg font-bold text-[#e5b82e] sm:text-xl">
                4 Hệ đai
              </p>
              <p className="text-xs text-slate-300">Lộ trình rèn luyện bài bản</p>
            </div>
            <div className="px-4 py-4 text-center">
              <p className="text-lg font-bold text-[#e5b82e] sm:text-xl">
                100% Công khai
              </p>
              <p className="text-xs text-slate-300">Không thu thập dữ liệu cá nhân</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tinh thần & Giá trị cốt lõi Vovinam */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6700]">
              Bản sắc Võ Việt
            </p>
            <h2 className="mt-1.5 text-3xl font-bold text-[#041836] sm:text-4xl">
              Tinh thần & Giá trị Vovinam – Việt Võ Đạo
            </h2>
          </div>
          <Link
            href="/gioi-thieu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] transition hover:text-[#9a6700]"
          >
            <span>Tìm hiểu lịch sử & hệ thống đai</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="group rounded-xl border border-[#e2ddd3] border-t-4 border-t-[#0a3678] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="inline-flex rounded-lg bg-[#eef3fa] p-3 text-[#0a3678] transition group-hover:bg-[#0a3678] group-hover:text-white">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#041836]">
              Cương nhu phối triển
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4f5663]">
              Kết hợp hài hòa giữa đòn thế cương quyết mạnh mẽ và sự uyển chuyển,
              linh hoạt của hình tượng cây tre Việt Nam trong tự vệ và đối luyện.
            </p>
          </article>

          <article className="group rounded-xl border border-[#e2ddd3] border-t-4 border-t-[#c99710] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="inline-flex rounded-lg bg-[#fef9e7] p-3 text-[#9a6700] transition group-hover:bg-[#c99710] group-hover:text-white">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#041836]">
              Cách mạng tâm thân
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4f5663]">
              Rèn luyện thân thể khỏe mạnh, dẻo dai song song với tu dưỡng đạo đức,
              tính kỷ luật, sự khiêm nhường và bản lĩnh vượt qua thử thách.
            </p>
          </article>

          <article className="group rounded-xl border border-[#e2ddd3] border-t-4 border-t-[#0a3678] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="inline-flex rounded-lg bg-[#eef3fa] p-3 text-[#0a3678] transition group-hover:bg-[#0a3678] group-hover:text-white">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#041836]">
              Sống cho mình, giúp cho mọi người
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4f5663]">
              Xây dựng môi trường tập luyện lành mạnh, tôn sư trọng đạo, gắn kết
              đồng môn và lan tỏa tinh thần thượng võ trong cộng đồng địa phương.
            </p>
          </article>
        </div>

        {/* Thanh lộ trình 4 màu đai */}
        <div className="mt-10 rounded-xl border border-[#e2ddd3] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#9a6700]" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[#041836]">
                Hệ thống đẳng cấp đai Vovinam
              </h3>
            </div>
            <Link
              href="/gioi-thieu"
              className="text-xs font-bold text-[#0a3678] hover:underline"
            >
              Xem ý nghĩa chi tiết →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vovinamBeltSystem.map((belt) => (
              <div
                key={belt.name}
                className="rounded-lg border border-[#e2ddd3] bg-[#faf8f4] p-4 transition hover:border-[#0a3678]/40"
              >
                <div
                  className="h-2.5 w-full rounded-full"
                  style={{
                    backgroundColor: belt.colorHex,
                    border: belt.borderHex
                      ? `1px solid ${belt.borderHex}`
                      : undefined,
                  }}
                />
                <p className="mt-3 text-sm font-bold text-[#041836]">
                  {belt.name}
                </p>
                <p className="mt-1 text-xs text-[#4f5663]">{belt.levels}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Các lớp học nổi bật */}
      <section className="border-y border-[#e2ddd3] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9a6700]">
                Chương trình tập luyện
              </p>
              <h2 className="mt-1.5 text-3xl font-bold text-[#041836] sm:text-4xl">
                Các lớp Vovinam theo độ tuổi
              </h2>
            </div>
            <Link
              href="/lop-hoc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] transition hover:text-[#9a6700]"
            >
              <span>Xem tất cả lớp học & lịch tập</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredClasses.map((cls) => (
              <article
                key={cls.id}
                className="flex flex-col justify-between rounded-xl border border-[#e2ddd3] bg-[#faf8f4] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0a3678]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0a3678] px-3 py-1 text-xs font-bold text-white">
                      {cls.ageRange}
                    </span>
                    <span
                      className={`rounded-md px-3 py-1 text-xs font-bold ${
                        cls.status === "Đang chiêu sinh"
                          ? "bg-emerald-100 text-emerald-900"
                          : cls.status === "Sắp khai giảng"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-red-100 text-red-900"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#041836]">
                    {cls.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4f5663]">
                    {cls.description}
                  </p>
                </div>

                <div className="mt-5 rounded-lg border border-[#e2ddd3] bg-white p-3.5 text-xs text-[#4f5663]">
                  <p className="font-bold text-[#14171c]">{cls.scheduleSummary}</p>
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
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2ddd3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6700]">
              Cập nhật hoạt động
            </p>
            <h2 className="mt-1.5 text-3xl font-bold text-[#041836] sm:text-4xl">
              Tin tức & Kiến thức Võ đạo
            </h2>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] transition hover:text-[#9a6700]"
            >
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              <span>Tất cả tin tức</span>
            </Link>
            <Link
              href="/thu-vien"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] transition hover:text-[#9a6700]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Thư viện hình ảnh</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e2ddd3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden border-b border-[#e2ddd3]">
                <SafeImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  width={640}
                  height={400}
                  className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4f5663]">
                  <span className="rounded bg-[#eef3fa] px-2.5 py-0.5 font-bold text-[#0a3678]">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#041836]">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="transition group-hover:text-[#0a3678]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4f5663]">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#e2ddd3] pt-3">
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
      <section className="bg-martial-grid border-t-4 border-[#c99710] bg-gradient-to-b from-[#041836] to-[#06214a] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e5b82e]/40 bg-[#0a3678]/60 px-3.5 py-1 text-xs font-bold text-[#e5b82e]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tư vấn trực tiếp — Bảo mật thông tin</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#e5b82e] sm:text-4xl">
              Tìm hiểu & Đăng ký tập luyện trực tiếp qua điện thoại
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Trang web không sử dụng biểu mẫu thu thập dữ liệu cá nhân. Quý phụ
              huynh và học viên có nhu cầu tìm hiểu lớp học vui lòng gọi điện
              trực tiếp để được giải đáp nhanh chóng.
            </p>
          </div>
          <div className="mt-8">
            <PhoneContactCard variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
