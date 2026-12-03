import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ClassesListClient from "@/components/ClassesListClient";
import PhoneContactCard from "@/components/PhoneContactCard";
import { martialClasses } from "@/data/classes";
import { clubConfig } from "@/data/club-config";

export const metadata: Metadata = {
  title: "Lớp học & Lịch tập luyện",
  description:
    "Danh sách các lớp học Vovinam theo độ tuổi, trạng thái chiêu sinh và lịch tập luyện tại CLB Vovinam Phường Tân Sơn Nhất.",
};

export default function ClassesPage() {
  return (
    <div>
      <PageHeader
        title="Lớp học & Lịch tập luyện"
        subtitle="Tra cứu các lớp Vovinam phù hợp theo độ tuổi, nội dung giảng dạy, khung giờ dự kiến và trạng thái tiếp nhận học viên."
        breadcrumbLabel="Lớp học & Lịch tập"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Thông báo xác nhận lịch tập theo Edge Case PRD */}
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#c99710]/50 bg-[#fef9e7] p-4 text-sm text-[#6b4c00]">
          <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6700]" aria-hidden="true" />
          <p>{clubConfig.scheduleNotice}</p>
        </div>

        <ClassesListClient classes={martialClasses} />

        <div className="mt-12">
          <PhoneContactCard />
        </div>
      </div>
    </div>
  );
}
