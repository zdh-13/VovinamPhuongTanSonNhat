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
import { GridPulse } from "@/components/ui/grid-pulse";

/** Vầng sáng nền quanh chữ để các ô lưới sáng không làm rối nét chữ */
const guard =
  "[text-shadow:0_0_6px_var(--color-background),0_0_14px_var(--color-background),0_0_30px_var(--color-background),0_0_52px_var(--color-background)]";

export default function HomePage() {
  const featuredClasses = martialClasses.slice(0, 3);
  const latestArticles = newsArticles.slice(0, 3);

  return (
    <div>
      {/* 1. Hero — Nền hiệu ứng GridPulse tương tác theo con trỏ chuột */}
      <section className="relative overflow-hidden border-b-4 border-[#eab308] bg-[#f7f8fa] text-[#0f172a]">
        <GridPulse />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h1
              className={`animate-hero-rise font-display text-3xl font-extrabold leading-[1.18] tracking-tight text-[#07224d] sm:text-4xl lg:text-[2.85rem] ${guard}`}
            >
              Câu lạc bộ Vovinam{" "}
              <span className="whitespace-nowrap text-[#0c3d8a]">
                Phường Tân Sơn Nhất
              </span>
            </h1>

            <p
              className={`animate-hero-rise-delay-1 mt-4 border-l-4 border-[#ca8a04] pl-4 font-display text-xl font-bold text-[#a16207] sm:text-2xl ${guard}`}
            >
              {clubConfig.tagline}
            </p>

            <p
              data-grid-avoid
              className={`animate-hero-rise-delay-1 mt-5 max-w-xl text-lg leading-relaxed text-[#334155] ${guard}`}
            >
              Môi trường rèn luyện Vovinam – Việt Võ Đạo dành cho thiếu nhi, học
              sinh, sinh viên và người đi làm (6–35 tuổi) tại Phường Tân Sơn
              Nhất. Tra cứu lớp học, lịch tập và liên hệ trực tiếp qua điện
              thoại.
            </p>

            <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap gap-4">
              <Link
                href="/lop-hoc"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#0c3d8a] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#07224d] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c3d8a] focus-visible:ring-offset-2"
              >
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span>Xem lớp học & Lịch tập</span>
              </Link>

              {clubConfig.officialPhone ? (
                <a
                  href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border-2 border-[#0c3d8a] bg-white px-6 py-3.5 text-base font-bold text-[#0c3d8a] transition hover:-translate-y-0.5 hover:bg-[#eff6ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c3d8a] focus-visible:ring-offset-2"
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
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border-2 border-[#0c3d8a] bg-white px-6 py-3.5 text-base font-bold text-[#0c3d8a] transition hover:-translate-y-0.5 hover:bg-[#eff6ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c3d8a] focus-visible:ring-offset-2"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Liên hệ CLB</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border-2 border-[#0c3d8a]/25 bg-white p-1.5 shadow-xl">
              <SafeImage
                src="/images/events/thi-thang-cap-khoa-2-2026/01.jpg"
                alt="Hoạt động kỳ thi thăng cấp Vovinam tại Phường Tân Sơn Nhất"
                width={960}
                height={640}
                className="aspect-[3/2] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tinh thần & Giá trị cốt lõi Vovinam */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-[#07224d] sm:text-4xl">
              Tinh thần & Giá trị Vovinam – Việt Võ Đạo
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Ba trụ cột rèn luyện thân thể, ý chí và đạo lý của môn sinh Việt Võ Đạo.
            </p>
          </div>
          <Link
            href="/gioi-thieu"
            className="group inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#0c3d8a] hover:underline"
          >
            <span>Tìm hiểu lịch sử & hệ thống đai</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#0c3d8a] bg-white p-7 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="inline-flex rounded-lg bg-[#eff6ff] p-3 text-[#0c3d8a]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#07224d]">
              Cương nhu phối triển
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Kết hợp hài hòa giữa đòn thế cương quyết mạnh mẽ và sự uyển chuyển,
              linh hoạt của hình tượng cây tre Việt Nam trong tự vệ và đối luyện.
            </p>
          </article>

          <article className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#ca8a04] bg-white p-7 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="inline-flex rounded-lg bg-[#fefce8] p-3 text-[#a16207]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#07224d]">
              Cách mạng tâm thân
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Rèn luyện thân thể khỏe mạnh, dẻo dai song song với tu dưỡng đạo đức,
              tính kỷ luật, sự khiêm nhường và bản lĩnh vượt qua thử thách.
            </p>
          </article>

          <article className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#0c3d8a] bg-white p-7 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="inline-flex rounded-lg bg-[#eff6ff] p-3 text-[#0c3d8a]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#07224d]">
              Sống cho mình, giúp cho mọi người
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Xây dựng môi trường tập luyện lành mạnh, tôn sư trọng đạo, gắn kết
              đồng môn và lan tỏa tinh thần thượng võ trong cộng đồng địa phương.
            </p>
          </article>
        </div>

        {/* Hệ thống 4 màu đai */}
        <div className="mt-10 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Compass className="h-6 w-6 text-[#a16207]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#07224d]">
                Hệ thống đẳng cấp đai Vovinam
              </h3>
            </div>
            <Link
              href="/gioi-thieu"
              className="text-base font-bold text-[#0c3d8a] hover:underline"
            >
              Xem ý nghĩa chi tiết
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vovinamBeltSystem.map((belt) => (
              <div
                key={belt.name}
                className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4"
              >
                <div
                  className="h-3 w-full rounded-full"
                  style={{
                    backgroundColor: belt.colorHex,
                    border: belt.borderHex
                      ? `1px solid ${belt.borderHex}`
                      : undefined,
                  }}
                />
                <p className="mt-3 font-display text-base font-bold text-[#07224d]">
                  {belt.name}
                </p>
                <p className="mt-1 text-sm text-[#475569]">{belt.levels}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Các lớp học theo độ tuổi */}
      <section className="border-y border-[#e2e8f0] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-[#07224d] sm:text-4xl">
                Các lớp Vovinam theo độ tuổi
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Chương trình tập luyện phân chia khoa học cho từng nhóm lứa tuổi.
              </p>
            </div>
            <Link
              href="/lop-hoc"
              className="group inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#0c3d8a] hover:underline"
            >
              <span>Xem tất cả lớp học & lịch tập</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredClasses.map((cls) => (
              <article
                key={cls.id}
                className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0c3d8a] px-3 py-1 text-sm font-bold text-white">
                      {cls.ageRange}
                    </span>
                    <span
                      className={`rounded-md px-3 py-1 text-sm font-bold ${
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

                  <h3 className="mt-4 font-display text-xl font-bold text-[#07224d]">
                    {cls.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#334155]">
                    {cls.description}
                  </p>
                </div>

                <div className="mt-5 rounded-lg border border-[#e2e8f0] bg-white p-4 text-sm text-[#334155]">
                  <p className="font-bold text-[#0f172a]">{cls.scheduleSummary}</p>
                  {cls.isSample && (
                    <p className="mt-1.5 text-sm italic text-[#854d0e]">
                      [Dữ liệu mẫu minh họa — Chờ xác nhận lịch chính thức]
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Hoạt động & Tin tức CLB (dùng ảnh sự kiện thật) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-[#07224d] sm:text-4xl">
              Hoạt động & Tin tức CLB
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Những sự kiện nổi bật và bài viết tìm hiểu môn phái Vovinam.
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link
              href="/tin-tuc"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#0c3d8a] hover:underline"
            >
              <Newspaper className="h-5 w-5" aria-hidden="true" />
              <span>Tất cả tin tức</span>
            </Link>
            <Link
              href="/thu-vien"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#0c3d8a] hover:underline"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>Thư viện hình ảnh</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/tin-tuc/${article.slug}`}
                className="block overflow-hidden border-b border-[#e2e8f0]"
              >
                <SafeImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  width={640}
                  height={400}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-sm text-[#475569]">
                  <span className="rounded bg-[#eff6ff] px-2.5 py-0.5 font-semibold text-[#0c3d8a]">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#07224d]">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="hover:text-[#0c3d8a] hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-base leading-relaxed text-[#334155]">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold text-[#0c3d8a] hover:underline"
                  >
                    <span>Đọc bài viết</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  {article.isSample && (
                    <span className="text-sm italic text-[#854d0e]">
                      [Mẫu]
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Khu vực Liên hệ qua điện thoại */}
      <section className="border-t-4 border-[#eab308] bg-[#07224d] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#facc15]/50 bg-[#0c3d8a] px-4 py-1.5 text-sm font-semibold text-[#facc15]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Tư vấn trực tiếp — Bảo mật thông tin</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#facc15] sm:text-4xl">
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
