import type { Metadata } from "next";
import Link from "next/link";
import { Award, BookOpen, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { instructors } from "@/data/instructors";
import PhoneContactCard from "@/components/PhoneContactCard";

export const metadata: Metadata = {
  title: "Đội ngũ Huấn luyện viên",
  description:
    "Thông tin chuyên môn, cấp đai và kinh nghiệm giảng dạy của đội ngũ Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất.",
};

const beltStyles = {
  yellow: "bg-[#e5b82e] text-[#181b20]",
  red: "bg-[#b91c1c] text-white",
  blue: "bg-[#0a4da2] text-white",
};

export default function InstructorsPage() {
  return (
    <div>
      <PageHeader
        title="Đội ngũ Huấn luyện viên"
        subtitle="Thông tin giới thiệu chuyên môn, cấp đai và kinh nghiệm hướng dẫn của các Huấn luyện viên phụ trách giảng dạy tại CLB."
        breadcrumbLabel="Huấn luyện viên"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Lưu ý tuân thủ quy định bảo mật thông tin cá nhân của PRD */}
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#e2ddd3] bg-white p-4 text-sm text-[#4f5663]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0a3678]" aria-hidden="true" />
          <p>
            Nhằm tôn trọng quyền riêng tư cá nhân, trang này chỉ hiển thị thông
            tin chuyên môn dạng văn bản khi được phép công bố và{" "}
            <strong>không đăng tải ảnh chân dung hay ảnh đại diện cá nhân</strong>.
            Danh sách chính thức sẽ được cập nhật khi Ban Chủ nhiệm CLB xác nhận.
          </p>
        </div>

        {instructors.length === 0 ? (
          <div className="rounded-lg border border-[#e2ddd3] bg-white p-8 text-center text-[#4f5663]">
            Thông tin đội ngũ Huấn luyện viên hiện chưa được cập nhật.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {instructors.map((hlv) => (
              <article
                key={hlv.id}
                className="flex flex-col justify-between rounded-lg border border-[#e2ddd3] bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-bold ${
                        beltStyles[hlv.beltColor]
                      }`}
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {hlv.beltRank}
                    </span>
                    {hlv.isSample && (
                      <span className="text-[11px] italic text-[#9a6700]">
                        [Hồ sơ mẫu]
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-[#06214a]">
                    {hlv.fullName}
                  </h2>
                  <p className="mt-1 text-sm font-bold text-[#0a3678]">
                    {hlv.position}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-[#e2ddd3] pt-4 text-sm text-[#4f5663]">
                    <p>
                      <strong className="text-[#181b20]">Chuyên môn:</strong>{" "}
                      {hlv.specialization}
                    </p>
                    <p>
                      <strong className="text-[#181b20]">Kinh nghiệm:</strong>{" "}
                      {hlv.experience}
                    </p>
                    <p className="leading-relaxed">{hlv.bio}</p>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#e2ddd3] pt-3">
                  <Link
                    href="/lop-hoc"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a3678] hover:underline"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Xem các lớp đang phụ trách</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12">
          <PhoneContactCard />
        </div>
      </div>
    </div>
  );
}
