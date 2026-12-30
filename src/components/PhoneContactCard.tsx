"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Phone } from "lucide-react";

interface PhoneContactCardProps {
  variant?: "light" | "dark";
}

const hotlineNumbers = [
  {
    phone: "0903322677",
    display: "0903 322 677",
    label: "HLV Trưởng Võ sư Tôn Nữ Quỳnh Mai",
    note: "Phụ trách chuyên môn CLB Vovinam Phường Tân Sơn Nhất",
  },
  {
    phone: "0932686725",
    display: "0932 686 725",
    label: "HLV Nguyễn Thanh Bình",
    note: "Ca Thứ 2 – 4 – 6 — Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)",
  },
  {
    phone: "0347868339",
    display: "0347 868 339",
    label: "HLV Nguyễn Công Minh",
    note: "Ca Thứ 3 – 5 – 7 — Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)",
  },
  {
    phone: "0775102236",
    display: "0775 102 236",
    label: "HLV Trần Việt Tài",
    note: "Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền (292 Âu Cơ, Phường Bảy Hiền)",
  },
];

export default function PhoneContactCard({
  variant = "light",
}: PhoneContactCardProps) {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      setTimeout(() => setCopiedPhone(null), 2500);
    } catch {
      // Người dùng có thể sao chép trực tiếp từ văn bản hiển thị
    }
  };

  return (
    <div
      className={`rounded-xl border p-6 sm:p-7 ${
        variant === "dark"
          ? "border-[#d8ae43] bg-[#123b5d] text-white"
          : "border-[#123b5d]/25 bg-white text-[#17212b] shadow-sm"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          className={`text-base font-bold ${
            variant === "dark" ? "text-[#d8ae43]" : "text-[#123b5d]"
          }`}
        >
          Đường dây nóng tư vấn & đăng ký tập luyện
        </p>
        <Link
          href="/lien-he"
          className={`inline-flex items-center gap-1.5 text-sm font-bold hover:underline ${
            variant === "dark" ? "text-[#d8ae43]" : "text-[#123b5d]"
          }`}
        >
          <span>Trang Liên hệ</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {hotlineNumbers.map((item) => {
          const isCopied = copiedPhone === item.phone;
          return (
            <div
              key={item.phone}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                variant === "dark"
                  ? "border-white/25 bg-[#0a2942]/60"
                  : "border-[#dedbd2] bg-[#fffefa]"
              }`}
            >
              <div>
                <p
                  className={`text-base font-bold ${
                    variant === "dark" ? "text-[#d8ae43]" : "text-[#123b5d]"
                  }`}
                >
                  {item.label === "HLV Trưởng Võ sư Tôn Nữ Quỳnh Mai" ? (
                    <>
                      HLV Trưởng{" "}
                      <span className="inline-block whitespace-nowrap">
                        Võ sư Tôn Nữ Quỳnh Mai
                      </span>
                    </>
                  ) : (
                    item.label
                  )}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    variant === "dark" ? "text-slate-200" : "text-[#58636c]"
                  }`}
                >
                  {item.note}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={`tel:${item.phone}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#d8ae43] px-3 py-2 text-sm font-bold text-[#123b5d] shadow transition hover:bg-[#e4c66f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123b5d]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.display}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(item.phone)}
                  aria-label={`Sao chép số ${item.display} (${item.label})`}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-2.5 py-2 text-sm font-semibold transition ${
                    variant === "dark"
                      ? "border-white/35 text-white hover:bg-white/10"
                      : "border-[#d2cec4] bg-white text-[#17212b] hover:bg-[#dedbd2]"
                  }`}
                >
                  {isCopied ? (
                    <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {isCopied ? `Đã sao chép số ${item.display}` : ""}
              </span>
            </div>
          );
        })}
      </div>

      <p
        className={`mt-3 text-sm ${
          variant === "dark" ? "text-slate-100" : "text-[#58636c]"
        }`}
      >
        Trên điện thoại, chạm vào số để gọi. Trên máy tính, dùng nút sao chép để lưu số vào clipboard.
      </p>
    </div>
  );
}
