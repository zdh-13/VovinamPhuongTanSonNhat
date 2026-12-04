import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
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
import { GridPulse } from "@/components/ui/grid-pulse";
import HeroPhotoShowcase from "@/components/HeroPhotoShowcase";
import BeltRankInteractive from "@/components/BeltRankInteractive";

/** Vầng sáng nền quanh chữ để các ô lưới sáng không làm rối nét chữ */
const guard =
  "[text-shadow:0_0_6px_var(--color-background),0_0_14px_var(--color-background),0_0_30px_var(--color-background),0_0_52px_var(--color-background)]";

export default function HomePage() {
  const featuredClasses = martialClasses;
  const leadArticle = newsArticles[0];
  const secondaryArticles = newsArticles.slice(1, 3);

  return (
    <div>
      {/* 1. Hero — Nền GridPulse tương tác + Bộ ảnh sự kiện thật */}
      <section className="relative overflow-hidden border-b-4 border-[#FFFF00] bg-[#f7f8fa] text-[#0f172a]">
        <GridPulse />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h1
              className={`animate-hero-rise text-[1.65rem] font-extrabold leading-[1.2] tracking-tight text-[#145BD2] sm:text-4xl lg:text-[2.85rem] ${guard}`}
            >
              Câu lạc bộ Vovinam{" "}
              <span className="inline-block whitespace-nowrap text-[#145BD2]">
                Phường Tân Sơn Nhất
              </span>
            </h1>

            <p
              className={`animate-hero-rise-delay-1 mt-4 border-l-4 border-[#ca8a04] pl-4 text-xl font-bold text-[#a16207] sm:text-2xl ${guard}`}
            >
              {clubConfig.tagline}
            </p>

            <p
              data-grid-avoid
              className={`animate-hero-rise-delay-1 mt-5 max-w-xl text-lg leading-relaxed text-[#334155] ${guard}`}
            >
              Môi trường rèn luyện Vovinam – Việt Võ Đạo dành cho thiếu nhi, học
              sinh, sinh viên và người đi làm (từ 4 tuổi trở lên) tại{" "}
              <span className="whitespace-nowrap">Phường Tân Sơn Nhất</span>.
              Tra cứu lớp học, lịch tập và liên hệ trực tiếp qua điện thoại.
            </p>

            <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap gap-4">
              <Link
                href="/lop-hoc"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#145BD2] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#145BD2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2"
              >
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span>Xem lớp học & Lịch tập</span>
              </Link>

              {clubConfig.officialPhone ? (
                <a
                  href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border-2 border-[#145BD2] bg-white px-6 py-3.5 text-base font-bold text-[#145BD2] transition hover:-translate-y-0.5 hover:bg-[#eff6ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>
                    Gọi tư vấn:{" "}
                    {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </span>
                </a>
              ) : (
                <Link
                  href="/lien-he"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border-2 border-[#145BD2] bg-white px-6 py-3.5 text-base font-bold text-[#145BD2] transition hover:-translate-y-0.5 hover:bg-[#eff6ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Liên hệ CLB</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPhotoShowcase />
          </div>
        </div>
      </section>

      {/* 2. Tinh thần Võ Việt & Hệ thống Đai — Bố cục biên tập bất đối xứng 12 cột */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-[#145BD2] sm:text-4xl">
              Tinh thần & Giá trị Vovinam – Việt Võ Đạo
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Ba trụ cột rèn luyện thân thể, ý chí và đạo lý của môn sinh Việt Võ Đạo.
            </p>
          </div>
          <Link
            href="/gioi-thieu"
            className="group inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
          >
            <span>Tìm hiểu lịch sử & câu lạc bộ</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Cột trái: Bộ chọn tương tác 4 màu đai */}
          <div className="lg:col-span-6">
            <BeltRankInteractive belts={vovinamBeltSystem} />
          </div>

          {/* Cột phải: 3 trụ cột giá trị trình bày kiểu biên tập thoáng mắt, không đóng khung SaaS */}
          <div className="divide-y divide-[#e2e8f0] rounded-2xl border border-[#e2e8f0] bg-white px-6 shadow-sm sm:px-8 lg:col-span-6">
            <div className="flex items-start gap-4 py-6">
              <div className="mt-0.5 rounded-lg bg-[#eff6ff] p-2.5 text-[#145BD2]">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#145BD2]">
                  Cương nhu phối triển
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                  Kết hợp hài hòa giữa đòn thế cương quyết mạnh mẽ và sự uyển
                  chuyển, linh hoạt của hình tượng cây tre Việt Nam trong tự vệ
                  và đối luyện.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-6">
              <div className="mt-0.5 rounded-lg bg-[#fefce8] p-2.5 text-[#a16207]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#145BD2]">
                  Cách mạng tâm thân
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                  Rèn luyện thân thể khỏe mạnh, dẻo dai song song với tu dưỡng
                  đạo đức, tính kỷ luật, sự khiêm nhường và bản lĩnh vượt qua thử
                  thách.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-6">
              <div className="mt-0.5 rounded-lg bg-[#eff6ff] p-2.5 text-[#145BD2]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#145BD2]">
                  Sống cho mình, giúp cho mọi người
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                  Xây dựng môi trường tập luyện lành mạnh, tôn sư trọng đạo, gắn
                  kết đồng môn và lan tỏa tinh thần thượng võ trong cộng đồng
                  địa phương.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Các lớp học theo độ tuổi — Danh sách lịch trình có cấu trúc rõ ràng */}
      <section className="border-y border-[#e2e8f0] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold text-[#145BD2] sm:text-4xl">
                Các lớp Vovinam theo độ tuổi
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Chương trình tập luyện phân chia khoa học cho từng nhóm lứa tuổi.
              </p>
            </div>
            <Link
              href="/lop-hoc"
              className="group inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
            >
              <span>Xem tất cả lớp học & lịch tập</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 space-y-4">
            {featuredClasses.map((cls) => (
              <article
                key={cls.id}
                className="grid items-center gap-5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#145BD2]/40 hover:shadow-md md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#145BD2] px-3 py-1 text-sm font-bold text-white">
                      {cls.ageRange}
                    </span>
                    <span
                      className={`rounded-md px-3 py-1 text-sm font-bold ${
                        cls.status === "Đang chiêu sinh"
                          ? "bg-emerald-100 text-emerald-900"
                          : cls.status === "Sắp khai giảng"
                          ? "bg-[#FFFF00] text-[#0f172a]"
                          : "bg-[#FF3B30] text-white"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#145BD2]">
                    {cls.name}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <p className="text-base leading-relaxed text-[#334155]">
                    {cls.description}
                  </p>
                </div>

                <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 text-sm text-[#334155] md:col-span-4">
                  <p className="font-bold text-[#0f172a]">
                    {cls.timeSlot
                      ? `${cls.scheduleSummary} · ${cls.timeSlot}`
                      : cls.scheduleSummary}
                  </p>
                  {cls.instructor && (
                    <p className="mt-1 font-semibold text-[#145BD2]">{cls.instructor}</p>
                  )}
                  <p className="mt-1 text-[#475569]">{cls.location}</p>
                  {cls.contactPhoneDisplay && (
                    <p className="mt-1 font-medium text-[#0f172a]">
                      SĐT: {cls.contactPhoneDisplay}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Hoạt động & Tin tức CLB — Bố cục tạp chí 7/5 bất đối xứng */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-[#145BD2] sm:text-4xl">
              Hoạt động & Tin tức CLB
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Những sự kiện thực tế tại địa phương và kiến thức môn phái Vovinam.
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link
              href="/tin-tuc"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
            >
              <Newspaper className="h-5 w-5" aria-hidden="true" />
              <span>Tất cả tin tức</span>
            </Link>
            <Link
              href="/thu-vien"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>Thư viện hình ảnh</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Tin nổi bật chính (7 cột) */}
          {leadArticle && (
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md lg:col-span-7">
              {leadArticle.achievements && leadArticle.achievements.length > 0 ? (
                <Link
                  href={`/tin-tuc/${leadArticle.slug}`}
                  className="grid grid-cols-1 gap-3 border-b border-[#e2e8f0] bg-[#f8fafc] p-4 sm:grid-cols-3"
                >
                  {leadArticle.achievements.map((item) => (
                    <div
                      key={item.athleteName}
                      className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white"
                    >
                      <div className="overflow-hidden">
                        <SafeImage
                          src={item.image}
                          alt={item.alt}
                          width={480}
                          height={360}
                          className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="text-sm font-bold leading-snug text-[#145BD2]">
                          {item.athleteName}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#475569]">
                          {item.medal}
                        </p>
                      </div>
                    </div>
                  ))}
                </Link>
              ) : (
                <Link
                  href={`/tin-tuc/${leadArticle.slug}`}
                  className="block overflow-hidden border-b border-[#e2e8f0]"
                >
                  <SafeImage
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    width={900}
                    height={560}
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between gap-2 text-sm text-[#475569]">
                  <span className="rounded bg-[#eff6ff] px-3 py-0.5 font-semibold text-[#145BD2]">
                    {leadArticle.category}
                  </span>
                  <span>{leadArticle.publishedAt}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold leading-snug text-[#145BD2]">
                  <Link
                    href={`/tin-tuc/${leadArticle.slug}`}
                    className="hover:text-[#145BD2] hover:underline"
                  >
                    {leadArticle.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-[#334155]">
                  {leadArticle.excerpt}
                </p>
                <div className="mt-5 border-t border-[#e2e8f0] pt-4">
                  <Link
                    href={`/tin-tuc/${leadArticle.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
                  >
                    <span>Đọc bài viết & xem ảnh sự kiện</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 2 tin phụ xếp chồng (5 cột) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondaryArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-row lg:flex-col"
              >
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="block shrink-0 overflow-hidden border-b border-[#e2e8f0] sm:w-44 sm:border-r sm:border-b-0 lg:w-full lg:border-r-0 lg:border-b"
                >
                  <SafeImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    width={640}
                    height={360}
                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-sm text-[#475569]">
                    <span className="font-semibold text-[#145BD2]">
                      {article.category}
                    </span>
                    <span>{article.publishedAt}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#145BD2]">
                    <Link
                      href={`/tin-tuc/${article.slug}`}
                      className="hover:text-[#145BD2] hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <div className="mt-3 pt-1">
                    <Link
                      href={`/tin-tuc/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#145BD2] hover:underline"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Khu vực Liên hệ qua điện thoại */}
      <section className="border-t-4 border-[#FFFF00] bg-[#145BD2] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFFF00]/50 bg-[#145BD2] px-4 py-1.5 text-sm font-semibold text-[#FFFF00]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Tư vấn trực tiếp — Bảo mật thông tin</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold text-[#FFFF00] sm:text-4xl">
              Tìm hiểu & Đăng ký tập luyện trực tiếp qua điện thoại
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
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
