import Link from "next/link";
import { Phone } from "lucide-react";
import { clubConfig } from "@/data/club-config";
import SafeImage from "@/components/SafeImage";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-accent bg-primary text-blue-50">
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
                <h2 className="font-display text-lg font-bold text-accent">
                  Câu lạc bộ Vovinam Phường <span className="whitespace-nowrap">Tân Sơn Nhất</span>
                </h2>
                <p className="text-sm text-blue-100">{clubConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-base leading-relaxed text-blue-100">
              Trang thông tin công khai giới thiệu hoạt động tập luyện Vovinam –
              Việt Võ Đạo tại Phường Tân Sơn Nhất dành cho thiếu nhi, thanh
              thiếu niên, sinh viên và người đi làm.
            </p>
          </div>

          {/* Cột 2 */}
          <div>
            <h3 className="font-display text-lg font-bold text-accent">
              Trang thông tin
            </h3>
            <ul className="mt-4 space-y-2.5 text-base">
              <li>
                <Link href="/gioi-thieu" className="text-blue-50 hover:text-accent hover:underline">
                  Giới thiệu Vovinam & Câu lạc bộ
                </Link>
              </li>
              <li>
                <Link href="/huan-luyen-vien" className="text-blue-50 hover:text-accent hover:underline">
                  Đội ngũ Huấn luyện viên
                </Link>
              </li>
              <li>
                <Link href="/lop-hoc" className="text-blue-50 hover:text-accent hover:underline">
                  Lớp học & Lịch tập luyện
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="text-blue-50 hover:text-accent hover:underline">
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li>
                <Link href="/thu-vien" className="text-blue-50 hover:text-accent hover:underline">
                  Thư viện hình ảnh
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="text-blue-50 hover:text-accent hover:underline">
                  Liên hệ & Đăng ký học
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3 */}
          <div>
            <h3 className="font-display text-lg font-bold text-accent">
              Liên hệ trực tiếp
            </h3>
            <div className="mt-4 space-y-3.5 text-base">
              {clubConfig.officialPhone ? (
                <p>
                  Điện thoại tư vấn & đăng ký:{" "}
                  <a
                    href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-bold text-accent underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                  </a>
                </p>
              ) : (
                <p className="rounded-lg border border-white/20 bg-primary p-3.5 text-sm leading-relaxed text-white">
                  Số điện thoại chính thức đang được Ban Chủ nhiệm CLB xác nhận và
                  sẽ cập nhật tại mục{" "}
                  <Link href="/lien-he" className="font-bold text-accent underline">
                    Liên hệ
                  </Link>
                  .
                </p>
              )}

              <div className="space-y-1 text-sm leading-relaxed text-blue-100">
                <p>
                  Địa điểm 1:{" "}
                  {clubConfig.officialAddress ??
                    "Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)"}
                </p>
                <p>Địa điểm 2: Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền (292 Âu Cơ, Phường Bảy Hiền)</p>
              </div>

              {clubConfig.socialLinks.tiktok && (
                <p className="text-sm leading-relaxed text-blue-100">
                  Kênh TikTok CLB:{" "}
                  <a
                    href={clubConfig.socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-accent underline hover:text-white"
                  >
                    @clb_vovinam_tanbinh
                  </a>
                </p>
              )}


            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-sm text-blue-200">
          © 2026 {clubConfig.name}. {clubConfig.tagline}
        </div>
      </div>
    </footer>
  );
}
