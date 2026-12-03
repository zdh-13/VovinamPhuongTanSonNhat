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
      // Fallback: người dùng có thể bôi đen sao chép trực tiếp từ văn bản hiển thị
    }
  };

  if (!phone) {
    return (
      <div
        className={`rounded-lg border p-5 sm:p-6 ${
          variant === "dark"
            ? "border-[#e5b82e]/50 bg-[#0a3678] text-white"
            : "border-[#c99710]/50 bg-[#fef9e7] text-[#181b20]"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`rounded-full p-2.5 ${
              variant === "dark"
                ? "bg-[#06214a] text-[#e5b82e]"
                : "bg-[#e5b82e]/25 text-[#9a6700]"
            }`}
          >
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3
              className={`text-lg font-bold ${
                variant === "dark" ? "text-[#e5b82e]" : "text-[#06214a]"
              }`}
            >
              Số điện thoại liên hệ đang chờ xác nhận
            </h3>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                variant === "dark" ? "text-slate-200" : "text-[#4f5663]"
              }`}
            >
              Ban Chủ nhiệm CLB Vovinam Phường Tân Sơn Nhất đang hoàn tất việc
              xác nhận số điện thoại tiếp nhận tư vấn chính thức. Để đảm bảo
              tính chính xác, trang web không hiển thị số điện thoại giả định
              hoặc chưa kiểm chứng.
            </p>
            <p
              className={`mt-2 text-xs italic ${
                variant === "dark" ? "text-slate-300" : "text-[#6b4c00]"
              }`}
            >
              Khi số điện thoại chính thức được cập nhật, nút gọi trực tiếp (định
              dạng <code>tel:</code>) sẽ tự động kích hoạt tại vị trí này.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-lg border p-5 sm:p-6 ${
        variant === "dark"
          ? "border-[#e5b82e] bg-[#0a3678] text-white"
          : "border-[#0a3678]/25 bg-white text-[#181b20] shadow-sm"
      }`}
    >
      <p
        className={`text-sm font-bold uppercase tracking-wider ${
          variant === "dark" ? "text-[#e5b82e]" : "text-[#0a3678]"
        }`}
      >
        Đường dây nóng tư vấn & đăng ký tập luyện
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-2.5 rounded bg-[#e5b82e] px-5 py-3 text-lg font-bold text-[#06214a] shadow transition hover:bg-[#f2ca4b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a3678]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>Gọi ngay: {displayPhone}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded border px-3.5 py-2.5 text-sm font-medium transition ${
            variant === "dark"
              ? "border-white/30 text-white hover:bg-white/10"
              : "border-[#d4cfc4] bg-[#faf8f4] text-[#181b20] hover:bg-[#f0ece3]"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Đã sao chép</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Sao chép số: {displayPhone}</span>
            </>
          )}
        </button>
      </div>
      <p
        className={`mt-3 text-sm ${
          variant === "dark" ? "text-slate-200" : "text-[#4f5663]"
        }`}
      >
        Trên điện thoại, bạn có thể chạm trực tiếp vào nút{" "}
        <strong>Gọi ngay</strong> để mở ứng dụng gọi điện. Trên máy tính, bạn
        có thể sao chép số điện thoại hiển thị ở trên.
      </p>
    </div>
  );
}
