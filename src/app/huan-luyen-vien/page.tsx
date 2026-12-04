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
  yellow: "bg-[#FFFF00] text-[#EF4444] border border-[#EF4444]/30",
  red: "bg-[#EF4444] text-white",
  blue: "bg-[#145BD2] text-white",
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
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-white p-5 text-base text-[#334155]">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
          <p>
            Nhằm tôn trọng quyền riêng tư cá nhân, trang này chỉ hiển thị thông
            tin chuyên môn dạng văn bản khi được phép công bố và{" "}
            <strong>không đăng tải ảnh chân dung hay ảnh đại diện cá nhân</strong>.
            Danh sách chính thức sẽ được cập nhật khi Ban Chủ nhiệm CLB xác nhận.
          </p>
        </div>

        {instructors.length === 0 ? (
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-8 text-center text-base text-[#475569]">
            Thông tin đội ngũ Huấn luyện viên hiện chưa được cập nhật.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {instructors.map((hlv) => (
              <article
                key={hlv.id}
                className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-sm font-bold ${
                        beltStyles[hlv.beltColor]
                      }`}
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {hlv.beltRank}
                    </span>
                    {hlv.isSample && (
                      <span className="text-sm italic text-[#854d0e]">
                        [Hồ sơ mẫu]
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-[#145BD2]">
                    {hlv.fullName}
                  </h2>
                  <p className="mt-1.5 text-base font-semibold text-[#145BD2]">
                    {hlv.position}
                  </p>

                  {(hlv.experience || hlv.bio) && (
                    <div className="mt-4 space-y-3 border-t border-[#e2e8f0] pt-4 text-base text-[#334155]">
                      {hlv.experience && (
                        <p>
                          <strong className="text-[#0f172a]">Lịch phụ trách:</strong>{" "}
                          {hlv.experience}
                        </p>
                      )}
                      {hlv.bio && <p className="leading-relaxed">{hlv.bio}</p>}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                  <Link
                    href="/lop-hoc"
                    className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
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
