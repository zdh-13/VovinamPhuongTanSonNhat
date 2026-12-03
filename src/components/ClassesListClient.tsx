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

  const filteredClasses =
    selectedStatus === "Tất cả"
      ? classes
      : classes.filter((c) => c.status === selectedStatus);

  return (
    <div>
      {/* Bộ lọc trạng thái lớp */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-bold text-[#06214a]">
          Lọc theo trạng thái:
        </span>
        {statusFilters.map((status) => {
          const active = selectedStatus === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${
                active
                  ? "border-[#0a3678] bg-[#0a3678] text-white"
                  : "border-[#d4cfc4] bg-white text-[#181b20] hover:border-[#0a3678] hover:text-[#0a3678]"
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      {filteredClasses.length === 0 ? (
        <div className="rounded-lg border border-[#e2ddd3] bg-white p-8 text-center text-[#4f5663]">
          Hiện chưa có lớp học nào thuộc trạng thái “{selectedStatus}”.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredClasses.map((cls) => {
            const isSuspended = cls.status === "Tạm ngưng";

            return (
              <article
                key={cls.id}
                className={`flex flex-col justify-between rounded-lg border p-6 shadow-sm ${
                  isSuspended
                    ? "border-red-200 bg-red-50/40"
                    : "border-[#e2ddd3] bg-white"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#0a3678] px-3 py-1 text-xs font-bold text-white">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {cls.targetGroup} ({cls.ageRange})
                    </span>

                    <span
                      className={`rounded px-3 py-1 text-xs font-bold ${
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

                  <h2 className="mt-4 text-2xl font-bold text-[#06214a]">
                    {cls.name}
                  </h2>
                  {cls.isSample && (
                    <p className="mt-1 text-xs italic text-[#9a6700]">
                      [Thông tin lớp học mẫu — Chờ xác nhận chính thức]
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#4f5663]">
                    {cls.description}
                  </p>

                  {/* Lịch tập & Địa điểm */}
                  <div className="mt-5 space-y-2 rounded-md border border-[#e2ddd3] bg-[#faf8f4] p-4 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#181b20]">Lịch học:</strong>{" "}
                        {cls.scheduleSummary}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#181b20]">Khung giờ:</strong>{" "}
                        {cls.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0a3678]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#181b20]">Địa điểm:</strong>{" "}
                        {cls.location}
                      </span>
                    </div>
                  </div>

                  {/* Nội dung rèn luyện */}
                  <div className="mt-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#06214a]">
                      Nội dung rèn luyện chính
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#4f5663]">
                      {cls.curriculum.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Phần hướng dẫn liên hệ hoặc thông báo tạm ngưng */}
                <div className="mt-6 border-t border-[#e2ddd3] pt-4">
                  {isSuspended ? (
                    <div className="flex items-start gap-2 rounded bg-red-100/70 p-3 text-xs font-medium text-red-900">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Lớp học này hiện đang <strong>tạm ngưng</strong> và chưa
                        nhận đăng ký mới. Quý học viên vui lòng tham khảo các lớp
                        đang chiêu sinh khác.
                      </span>
                    </div>
                  ) : clubConfig.officialPhone ? (
                    <a
                      href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 rounded bg-[#0a3678] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#06214a]"
                    >
                      <Phone className="h-4 w-4 text-[#e5b82e]" aria-hidden="true" />
                      <span>
                        Gọi hỏi lớp học:{" "}
                        {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                      </span>
                    </a>
                  ) : (
                    <Link
                      href="/lien-he"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0a3678] hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Xem hướng dẫn liên hệ đăng ký lớp học</span>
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
