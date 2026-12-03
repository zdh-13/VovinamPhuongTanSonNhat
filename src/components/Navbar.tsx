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
    <header className="sticky top-0 z-40 border-b border-[#facc15]/30 bg-[#07224d] text-white shadow-md">
      <div className="h-1 w-full bg-[#eab308]" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
          onClick={() => setMobileOpen(false)}
        >
          <div className="rounded-lg border border-[#facc15]/50 bg-[#0c3d8a] p-1.5 transition group-hover:border-[#facc15]">
            <SafeImage
              src="/images/vovinam-emblem.svg"
              alt="Huy hiệu Câu lạc bộ Vovinam Phường Tân Sơn Nhất"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-wide text-[#facc15]">
              Vovinam
            </span>
            <span className="block text-sm font-medium text-slate-100">
              Phường Tân Sơn Nhất
            </span>
          </div>
        </Link>

        {/* Điều hướng máy tính */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1.5 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex min-h-[44px] items-center rounded-md px-3.5 py-2 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15] ${
                  active
                    ? "bg-[#0c3d8a] font-semibold text-[#facc15]"
                    : "text-slate-100 hover:bg-[#0c3d8a]/70 hover:text-[#facc15]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-3.5 bottom-1.5 left-3.5 h-0.5 rounded-full bg-[#facc15]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Nút liên hệ nhanh */}
        <div className="hidden items-center gap-3 lg:flex">
          {clubConfig.officialPhone ? (
            <a
              href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#facc15] px-4 py-2 text-base font-bold text-[#07224d] shadow-sm transition hover:bg-[#fde047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}</span>
            </a>
          ) : (
            <Link
              href="/lien-he"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#facc15]/80 bg-[#0c3d8a] px-4 py-2 text-base font-semibold text-[#facc15] transition hover:bg-[#114ba6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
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
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/30 text-white transition hover:bg-[#0c3d8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu di động */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-white/15 bg-[#0a2d66] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-md px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "border-l-4 border-[#facc15] bg-[#07224d] font-semibold text-[#facc15]"
                        : "text-slate-100 hover:bg-[#0c3d8a]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-white/15 pt-4">
            {clubConfig.officialPhone ? (
              <a
                href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#facc15] px-4 py-3 text-base font-bold text-[#07224d]"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Gọi ngay: {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}</span>
              </a>
            ) : (
              <Link
                href="/lien-he"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#facc15]/80 bg-[#07224d] px-4 py-3 text-base font-semibold text-[#facc15]"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Thông tin liên hệ CLB</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
