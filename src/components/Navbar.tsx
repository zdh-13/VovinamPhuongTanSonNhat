"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { clubConfig } from "@/data/club-config";
import SafeImage from "@/components/SafeImage";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/huan-luyen-vien", label: "Huấn luyện viên" },
  { href: "/lop-hoc", label: "Lớp học & Lịch tập" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/thu-vien", label: "Thư viện" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#d4cfc4] bg-[#06214a] text-white shadow-sm">
      {/* Dải viền vàng truyền thống phía trên */}
      <div className="h-1 w-full bg-gradient-to-r from-[#b8860b] via-[#e5b82e] to-[#b8860b]" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo & Tên CLB */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e] rounded"
          onClick={() => setMobileOpen(false)}
        >
          <SafeImage
            src="/images/vovinam-emblem.svg"
            alt="Huy hiệu Câu lạc bộ Vovinam Phường Tân Sơn Nhất"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
          />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-wide text-[#e5b82e] sm:text-lg">
              VOVINAM
            </span>
            <span className="block text-xs font-normal text-slate-100 sm:text-sm">
              Phường Tân Sơn Nhất
            </span>
          </div>
        </Link>

        {/* Điều hướng máy tính */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e] ${
                  active
                    ? "bg-[#0a3678] text-[#e5b82e] underline decoration-[#e5b82e] underline-offset-4"
                    : "text-slate-100 hover:bg-[#0a3678]/70 hover:text-[#e5b82e]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Nút liên hệ nhanh / Số điện thoại */}
        <div className="hidden items-center gap-3 lg:flex">
          {clubConfig.officialPhone ? (
            <a
              href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded border border-[#e5b82e] bg-[#e5b82e] px-3.5 py-1.5 text-sm font-bold text-[#06214a] transition hover:bg-[#f2ca4b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}</span>
            </a>
          ) : (
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 rounded border border-[#e5b82e]/70 bg-[#0a3678] px-3.5 py-1.5 text-sm font-medium text-[#e5b82e] transition hover:bg-[#0e4596] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Liên hệ CLB</span>
            </Link>
          )}
        </div>

        {/* Nút mở menu di động */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          className="inline-flex items-center justify-center rounded border border-white/25 p-2 text-slate-100 hover:bg-[#0a3678] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu di động & máy tính bảng */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-white/15 bg-[#082b60] px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded px-3 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "bg-[#06214a] text-[#e5b82e]"
                        : "text-slate-100 hover:bg-[#0a3678]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-white/15 pt-3">
            {clubConfig.officialPhone ? (
              <a
                href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded bg-[#e5b82e] px-4 py-2.5 text-base font-bold text-[#06214a]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Gọi ngay: {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}</span>
              </a>
            ) : (
              <Link
                href="/lien-he"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded border border-[#e5b82e]/70 bg-[#06214a] px-4 py-2.5 text-base font-medium text-[#e5b82e]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Thông tin liên hệ CLB</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
