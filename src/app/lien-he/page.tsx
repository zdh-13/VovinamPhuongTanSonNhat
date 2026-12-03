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
        {/* 1. Thẻ số điện thoại chính thức */}
        <section aria-labelledby="phone-contact-heading">
          <h2 id="phone-contact-heading" className="mb-4 text-2xl font-bold text-[#06214a]">
            Liên hệ trực tiếp qua điện thoại
          </h2>
          <PhoneContactCard />
        </section>

        {/* 2. Hướng dẫn gọi điện hỏi thông tin & đăng ký */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-md bg-[#eef3fa] p-2.5 text-[#0a3678]">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#06214a]">
              Hướng dẫn trao đổi khi gọi điện
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
              Để được tư vấn nhanh và chính xác nhất về lớp học phù hợp, quý
              phụ huynh hoặc học viên có thể chuẩn bị sẵn các thông tin sau khi
              gọi cho câu lạc bộ:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#181b20]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                <span>Độ tuổi của người đăng ký tập luyện (từ 6–35 tuổi).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                <span>
                  Lớp học quan tâm (xem trước tại trang{" "}
                  <Link href="/lop-hoc" className="font-bold text-[#0a3678] underline">
                    Lớp học & Lịch tập
                  </Link>
                  ).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                <span>
                  Khung thời gian thuận tiện trong tuần và kinh nghiệm tập võ
                  trước đây (nếu có).
                </span>
              </li>
            </ul>
          </div>

          {/* 3. Địa điểm & Chính sách không thu thập dữ liệu */}
          <div className="space-y-6">
            <div className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-md bg-[#fef9e7] p-2.5 text-[#9a6700]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#06214a]">
                Địa điểm sinh hoạt
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
                {clubConfig.officialAddress ??
                  "Địa chỉ điểm tập chính thức tại Phường Tân Sơn Nhất đang được Ban Chủ nhiệm CLB cập nhật và sẽ công bố ngay sau khi hoàn tất xác nhận."}
              </p>
            </div>

            <div className="rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-md bg-[#eef3fa] p-2.5 text-[#0a3678]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#06214a]">
                Cam kết bảo mật & Quyền riêng tư
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4f5663]">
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
