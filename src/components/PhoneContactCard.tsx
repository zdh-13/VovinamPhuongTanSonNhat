"use client";

import { useState } from "react";
import { Check, Copy, Phone, Clock } from "lucide-react";
import { clubConfig } from "@/data/club-config";

interface PhoneContactCardProps {
  variant?: "light" | "dark";
}

export default function PhoneContactCard({
  variant = "light",
}: PhoneContactCardProps) {
  const [copied, setCopied] = useState(false);

  const phone = clubConfig.officialPhone;
  const displayPhone = clubConfig.officialPhoneDisplay ?? phone;

  const handleCopy = async () => {
    if (!phone) return;
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Người dùng có thể sao chép trực tiếp từ văn bản hiển thị
    }
  };

  if (!phone) {
    return (
      <div
        className={`rounded-xl border p-6 sm:p-7 ${
          variant === "dark"
            ? "border-[#FFFF00]/60 bg-[#145BD2] text-white"
            : "border-[#FFFF00]/60 bg-[#fefce8] text-[#0f172a]"
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`rounded-full p-3 ${
              variant === "dark"
                ? "bg-[#145BD2] text-[#FFFF00]"
                : "bg-[#fef08a] text-[#854d0e]"
            }`}
          >
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h3
              className={`font-display text-xl font-bold ${
                variant === "dark" ? "text-[#FFFF00]" : "text-[#145BD2]"
              }`}
            >
              Số điện thoại liên hệ đang chờ xác nhận
            </h3>
            <p
              className={`mt-2 text-base leading-relaxed ${
                variant === "dark" ? "text-slate-100" : "text-[#334155]"
              }`}
            >
              Ban Chủ nhiệm CLB Vovinam Phường Tân Sơn Nhất đang hoàn tất việc
              xác nhận số điện thoại tiếp nhận tư vấn chính thức. Để đảm bảo
              tính chính xác, trang web không hiển thị số điện thoại giả định
              hoặc chưa kiểm chứng.
            </p>
            <p
              className={`mt-2.5 text-sm ${
                variant === "dark" ? "text-slate-200" : "text-[#713f12]"
              }`}
            >
              Khi số điện thoại chính thức được cập nhật, nút gọi trực tiếp (định
              dạng <code>tel:</code>) sẽ tự động kích hoạt tại đây.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border p-6 sm:p-7 ${
        variant === "dark"
          ? "border-[#FFFF00] bg-[#145BD2] text-white"
          : "border-[#145BD2]/25 bg-white text-[#0f172a] shadow-sm"
      }`}
    >
      <p
        className={`text-base font-bold ${
          variant === "dark" ? "text-[#FFFF00]" : "text-[#145BD2]"
        }`}
      >
        Đường dây nóng tư vấn & đăng ký tập luyện
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#FFFF00] px-6 py-3 text-lg font-bold text-[#145BD2] shadow transition hover:bg-[#ffff66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>Gọi ngay: {displayPhone}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-[48px] items-center gap-2 rounded-lg border px-4 py-3 text-base font-semibold transition ${
            variant === "dark"
              ? "border-white/40 text-white hover:bg-white/10"
              : "border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] hover:bg-[#e2e8f0]"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <span>Đã sao chép</span>
            </>
          ) : (
            <>
              <Copy className="h-5 w-5" aria-hidden="true" />
              <span>Sao chép số: {displayPhone}</span>
            </>
          )}
        </button>
      </div>
      <p
        className={`mt-3 text-base ${
          variant === "dark" ? "text-slate-100" : "text-[#475569]"
        }`}
      >
        Trên điện thoại, bạn có thể chạm trực tiếp vào nút{" "}
        <strong>Gọi ngay</strong> để mở ứng dụng gọi điện. Trên máy tính, bạn
        có thể sao chép số điện thoại hiển thị ở trên.
      </p>
    </div>
  );
}
