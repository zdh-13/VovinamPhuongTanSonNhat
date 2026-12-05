import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, PhoneCall, ShieldCheck, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PhoneContactCard from "@/components/PhoneContactCard";
import { clubConfig } from "@/data/club-config";

export const metadata: Metadata = {
  title: "Liên hệ & Đăng ký học",
  description:
    "Thông tin liên hệ trực tiếp qua điện thoại để hỏi về lớp học, lịch tập và đăng ký tham gia CLB Vovinam Phường Tân Sơn Nhất.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Liên hệ & Đăng ký tập luyện"
        subtitle="Mọi thắc mắc về lớp học phù hợp, lịch tập và thủ tục nhập môn xin vui lòng liên hệ trực tiếp qua số điện thoại chính thức của câu lạc bộ."
        breadcrumbLabel="Liên hệ"
      />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <section aria-labelledby="phone-contact-heading">
          <h2 id="phone-contact-heading" className="mb-4 font-display text-2xl font-extrabold text-[#145BD2]">
            Liên hệ trực tiếp qua điện thoại
          </h2>
          <PhoneContactCard />
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
            <div className="inline-flex rounded-lg bg-[#eff6ff] p-3 text-[#145BD2]">
              <PhoneCall className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#145BD2]">
              Hướng dẫn trao đổi khi gọi điện
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
              Để được tư vấn nhanh và chính xác nhất về lớp học phù hợp, quý
              phụ huynh hoặc học viên có thể chuẩn bị sẵn các thông tin sau khi
              gọi cho câu lạc bộ:
            </p>
            <ul className="mt-4 space-y-3 text-base text-[#0f172a]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>Độ tuổi của người đăng ký tập luyện (từ 4 tuổi trở lên).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>
                  Lớp học quan tâm (xem trước tại trang{" "}
                  <Link href="/lop-hoc" className="font-bold text-[#145BD2] underline">
                    Lớp học & Lịch tập
                  </Link>
                  ).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>
                  Khung thời gian thuận tiện trong tuần và kinh nghiệm tập võ
                  trước đây (nếu có).
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
              <div className="inline-flex rounded-lg bg-[#fefce8] p-3 text-[#a16207]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#145BD2]">
                Địa điểm sinh hoạt & Kênh TikTok
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-base leading-relaxed text-[#334155]">
                <li>
                  •{" "}
                  {clubConfig.officialAddress ??
                    "Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)"}
                </li>
                <li>• Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền (292 Âu Cơ, Phường Bảy Hiền)</li>
              </ul>
              {clubConfig.socialLinks.tiktok && (
                <p className="mt-3 text-base text-[#334155]">
                  TikTok CLB:{" "}
                  <a
                    href={clubConfig.socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#145BD2] underline hover:opacity-80"
                  >
                    @clb_vovinam_tanbinh
                  </a>
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
              <div className="inline-flex rounded-lg bg-[#eff6ff] p-3 text-[#145BD2]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#145BD2]">
                Cam kết bảo mật & Quyền riêng tư
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
                Trang web này <strong>không sử dụng biểu mẫu đăng ký trực tuyến</strong>,
                không yêu cầu tạo tài khoản và không thu thập hay lưu trữ thông
                tin cá nhân của khách truy cập. Mọi hoạt động tư vấn và ghi
                danh được thực hiện trực tiếp qua điện thoại với câu lạc bộ.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
