"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, Calendar, Clock, MapPin, Phone, Users } from "lucide-react";
import type { ClassStatus, MartialClass } from "@/data/classes";
import { clubConfig } from "@/data/club-config";

interface ClassesListClientProps {
  classes: MartialClass[];
}

const statusFilters: Array<"Tất cả" | ClassStatus> = [
  "Tất cả",
  "Đang chiêu sinh",
  "Sắp khai giảng",
  "Tạm ngưng",
];

export default function ClassesListClient({ classes }: ClassesListClientProps) {
  const [selectedStatus, setSelectedStatus] = useState<"Tất cả" | ClassStatus>(
    "Tất cả"
  );

  const countByStatus = (status: "Tất cả" | ClassStatus) =>
    status === "Tất cả"
      ? classes.length
      : classes.filter((c) => c.status === status).length;

  const filteredClasses =
    selectedStatus === "Tất cả"
      ? classes
      : classes.filter((c) => c.status === selectedStatus);

  return (
    <div>
      {/* Bộ lọc trạng thái kèm số lượng (đạt chuẩn kích thước chạm >= 44px) */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-base font-bold text-[#145BD2]">
          Lọc theo trạng thái:
        </span>
        {statusFilters.map((status) => {
          const active = selectedStatus === status;
          const count = countByStatus(status);
          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-base font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2 ${
                active
                  ? "border-[#145BD2] bg-[#145BD2] text-white shadow-sm"
                  : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#145BD2] hover:text-[#145BD2]"
              }`}
            >
              <span>{status}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-sm ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#f1f5f9] text-[#475569]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredClasses.length === 0 ? (
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center text-base text-[#475569]">
          Hiện chưa có lớp học nào thuộc trạng thái “{selectedStatus}”.
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2">
          {filteredClasses.map((cls) => {
            const isSuspended = cls.status === "Tạm ngưng";
            const accentClass =
              cls.status === "Đang chiêu sinh"
                ? "border-t-emerald-600"
                : cls.status === "Sắp khai giảng"
                ? "border-t-[#ca8a04]"
                : "border-t-red-600";

            return (
              <article
                key={cls.id}
                className={`group flex flex-col justify-between rounded-xl border border-t-4 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7 ${accentClass} ${
                  isSuspended
                    ? "border-red-200 bg-red-50/40"
                    : "border-[#e2e8f0] bg-white hover:border-[#145BD2]/40"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#145BD2] px-3 py-1 text-sm font-bold text-white">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      {cls.targetGroup} ({cls.ageRange})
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

                  <h2 className="mt-4 font-display text-2xl font-bold text-[#145BD2]">
                    {cls.name}
                  </h2>
                  {cls.isSample && (
                    <p className="mt-1 text-sm italic text-[#854d0e]">
                      [Thông tin lớp học mẫu — Chờ xác nhận chính thức]
                    </p>
                  )}

                  <p className="mt-3 text-base leading-relaxed text-[#334155]">
                    {cls.description}
                  </p>

                  {/* Lịch tập, HLV & Địa điểm */}
                  <div className="mt-5 space-y-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 text-base text-[#334155]">
                    {cls.instructor && (
                      <div className="flex items-start gap-2.5">
                        <Users className="mt-1 h-4 w-4 shrink-0 text-[#145BD2]" aria-hidden="true" />
                        <span>
                          <strong className="text-[#0f172a]">Huấn luyện viên:</strong>{" "}
                          {cls.instructor}
                        </span>
                      </div>
                    )}
                    <div className="flex items-start gap-2.5">
                      <Calendar className="mt-1 h-4 w-4 shrink-0 text-[#145BD2]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0f172a]">Lịch học:</strong>{" "}
                        {cls.scheduleSummary}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-1 h-4 w-4 shrink-0 text-[#145BD2]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0f172a]">Khung giờ:</strong>{" "}
                        {cls.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#145BD2]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0f172a]">Địa điểm:</strong>{" "}
                        {cls.location}
                      </span>
                    </div>
                  </div>

                  {/* Nội dung rèn luyện */}
                  <div className="mt-5">
                    <h3 className="font-display text-base font-bold text-[#145BD2]">
                      Nội dung rèn luyện chính
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-base text-[#334155]">
                      {cls.curriculum.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Phần hướng dẫn liên hệ hoặc thông báo tạm ngưng */}
                <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                  {isSuspended ? (
                    <div className="flex items-start gap-2.5 rounded-lg bg-red-100/80 p-4 text-sm font-medium text-red-900">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>
                        Lớp học này hiện đang <strong>tạm ngưng</strong> và chưa
                        nhận đăng ký mới. Quý học viên vui lòng tham khảo các lớp
                        đang chiêu sinh khác.
                      </span>
                    </div>
                  ) : clubConfig.officialPhone ? (
                    <a
                      href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#145BD2] px-5 py-2.5 text-base font-bold text-white transition hover:bg-[#145BD2]"
                    >
                      <Phone className="h-4 w-4 text-[#FFFF00]" aria-hidden="true" />
                      <span>
                        Gọi hỏi lớp học:{" "}
                        {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                      </span>
                    </a>
                  ) : (
                    <Link
                      href="/lien-he"
                      className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-[#145BD2] hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Xem hướng dẫn liên hệ đăng ký lớp học →</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
