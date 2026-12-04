import Link from "next/link";
import { Phone, ShieldCheck } from "lucide-react";
import { clubConfig } from "@/data/club-config";
import SafeImage from "@/components/SafeImage";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-[#FFFF00] bg-[#145BD2] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Cột 1 */}
          <div>
            <div className="flex items-center gap-3">
              <SafeImage
                src="/images/logo.png"
                alt="Logo CLB Vovinam Phường Tân Sơn Nhất"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#FFFF00]">
                  {clubConfig.name}
                </h2>
                <p className="text-sm text-slate-200">{clubConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              Trang thông tin công khai giới thiệu hoạt động tập luyện Vovinam –
              Việt Võ Đạo tại Phường Tân Sơn Nhất dành cho thiếu nhi, thanh
              thiếu niên, sinh viên và người đi làm.
            </p>
          </div>

          {/* Cột 2 */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFFF00]">
              Trang thông tin
            </h3>
            <ul className="mt-4 space-y-2.5 text-base">
              <li>
                <Link href="/gioi-thieu" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Giới thiệu Vovinam & Câu lạc bộ
                </Link>
              </li>
              <li>
                <Link href="/huan-luyen-vien" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Đội ngũ Huấn luyện viên
                </Link>
              </li>
              <li>
                <Link href="/lop-hoc" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Lớp học & Lịch tập luyện
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li>
                <Link href="/thu-vien" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Thư viện hình ảnh
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="text-slate-100 hover:text-[#FFFF00] hover:underline">
                  Liên hệ & Đăng ký học
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3 */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFFF00]">
              Liên hệ trực tiếp
            </h3>
            <div className="mt-4 space-y-3.5 text-base">
              {clubConfig.officialPhone ? (
                <p>
                  Điện thoại tư vấn & đăng ký:{" "}
                  <a
                    href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#FFFF00] underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </a>
                </p>
              ) : (
                <p className="rounded-lg border border-white/20 bg-[#145BD2] p-3.5 text-sm leading-relaxed text-white">
                  Số điện thoại chính thức đang được Ban Chủ nhiệm CLB xác nhận và
                  sẽ cập nhật tại mục{" "}
                  <Link href="/lien-he" className="font-bold text-[#FFFF00] underline">
                    Liên hệ
                  </Link>
                  .
                </p>
              )}

              <p className="text-sm leading-relaxed text-slate-200">
                Địa điểm:{" "}
                {clubConfig.officialAddress ??
                  "Đang cập nhật địa chỉ chính thức tại Phường Tân Sơn Nhất."}
              </p>

              {clubConfig.socialLinks.tiktok && (
                <p className="text-sm leading-relaxed text-slate-200">
                  Kênh TikTok CLB:{" "}
                  <a
                    href={clubConfig.socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#FFFF00] underline hover:text-white"
                  >
                    @clb_vovinam_tanbinh
                  </a>
                </p>
              )}

              <div className="flex items-start gap-2 pt-1 text-sm text-slate-200">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FFFF00]" aria-hidden="true" />
                <span>
                  Trang web chỉ cung cấp thông tin công khai, không thu thập hay
                  lưu trữ dữ liệu cá nhân.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-sm text-slate-300">
          © 2026 {clubConfig.name}. {clubConfig.tagline}
        </div>
      </div>
    </footer>
  );
}
