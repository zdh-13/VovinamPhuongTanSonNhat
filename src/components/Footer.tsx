import Link from "next/link";
import { Phone, ShieldCheck } from "lucide-react";
import { clubConfig } from "@/data/club-config";
import SafeImage from "@/components/SafeImage";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-[#c99710] bg-[#06214a] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Cột 1: Giới thiệu ngắn */}
          <div>
            <div className="flex items-center gap-3">
              <SafeImage
                src="/images/vovinam-emblem.svg"
                alt="Huy hiệu CLB Vovinam Phường Tân Sơn Nhất"
                width={42}
                height={42}
                className="h-10 w-10"
              />
              <div>
                <h2 className="text-lg font-bold text-[#e5b82e]">
                  {clubConfig.name}
                </h2>
                <p className="text-sm italic text-slate-300">
                  {clubConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Trang thông tin điện tử công khai giới thiệu hoạt động tập luyện
              Vovinam – Việt Võ Đạo tại Phường Tân Sơn Nhất dành cho thiếu nhi,
              thanh thiếu niên, sinh viên và người đi làm.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-[#e5b82e]">
              Trang thông tin
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/gioi-thieu" className="hover:text-[#e5b82e] hover:underline">
                  Giới thiệu Vovinam & Câu lạc bộ
                </Link>
              </li>
              <li>
                <Link href="/huan-luyen-vien" className="hover:text-[#e5b82e] hover:underline">
                  Đội ngũ Huấn luyện viên
                </Link>
              </li>
              <li>
                <Link href="/lop-hoc" className="hover:text-[#e5b82e] hover:underline">
                  Lớp học & Lịch tập luyện
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-[#e5b82e] hover:underline">
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li>
                <Link href="/thu-vien" className="hover:text-[#e5b82e] hover:underline">
                  Thư viện hình ảnh
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-[#e5b82e] hover:underline">
                  Liên hệ & Đăng ký học
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Liên hệ trực tiếp & Quyền riêng tư */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-[#e5b82e]">
              Liên hệ trực tiếp
            </h3>
            <div className="mt-3 space-y-3 text-sm">
              {clubConfig.officialPhone ? (
                <p>
                  Điện thoại tư vấn & đăng ký:{" "}
                  <a
                    href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#e5b82e] underline"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </a>
                </p>
              ) : (
                <p className="rounded border border-white/20 bg-[#0a3678]/70 p-3 text-slate-200">
                  Số điện thoại chính thức đang được Ban Chủ nhiệm CLB xác nhận và
                  sẽ cập nhật tại mục{" "}
                  <Link href="/lien-he" className="font-bold text-[#e5b82e] underline">
                    Liên hệ
                  </Link>
                  .
                </p>
              )}

              <p className="text-slate-300">
                Địa điểm:{" "}
                {clubConfig.officialAddress ??
                  "Đang cập nhật địa chỉ chính thức tại Phường Tân Sơn Nhất."}
              </p>

              <div className="flex items-start gap-2 pt-1 text-xs text-slate-300">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#e5b82e]" aria-hidden="true" />
                <span>
                  Trang web chỉ cung cấp thông tin công khai, không thu thập hay
                  lưu trữ dữ liệu cá nhân của khách truy cập.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-slate-400">
          © 2026 {clubConfig.name}. {clubConfig.tagline}
        </div>
      </div>
    </footer>
  );
}
