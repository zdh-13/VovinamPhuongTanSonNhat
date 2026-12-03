"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  Home,
  Images,
  Menu,
  Newspaper,
  Phone,
  Shield,
  Users,
  X,
} from "lucide-react";
import { clubConfig } from "@/data/club-config";
import SafeImage from "@/components/SafeImage";
import LiquidGlassSpotlightNavigation, {
  type SpotlightItem,
} from "@/components/ui/liquid-glass-spotlight-navigation";

const primaryItems: SpotlightItem[] = [
  { id: "home", href: "/", label: "Trang chủ", icon: <Home /> },
  { id: "about", href: "/gioi-thieu", label: "Giới thiệu", icon: <Shield /> },
  { id: "instructors", href: "/huan-luyen-vien", label: "Huấn luyện viên", icon: <Users /> },
  { id: "classes", href: "/lop-hoc", label: "Lớp học", icon: <Calendar /> },
  { id: "news", href: "/tin-tuc", label: "Tin tức", icon: <Newspaper /> },
  { id: "media", href: "/thu-vien", label: "Thư viện", icon: <Images /> },
];

const secondaryItems: SpotlightItem[] = [
  { id: "contact", href: "/lien-he", label: "Liên hệ", icon: <Phone /> },
];

const allNavItems = [...primaryItems, ...secondaryItems];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getActiveId = () => {
    if (pathname === "/") return "home";
    const matched = allNavItems.find(
      (item) =>
        item.href !== "/" &&
        (pathname === item.href || pathname.startsWith(`${item.href}/`))
    );
    return matched?.id ?? "home";
  };

  const activeId = getActiveId();

  const handleNavigate = (
    item: SpotlightItem,
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    router.push(item.href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#facc15]/30 bg-[#07224d] text-white shadow-lg">
      <div className="h-1 w-full bg-[#eab308]" />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        {/* Thương hiệu CLB — 1 hàng duy nhất */}
        <Link
          href="/"
          className="group flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
          onClick={() => setMobileOpen(false)}
        >
          <div className="rounded-lg border border-[#facc15]/50 bg-[#0c3d8a] p-1 transition group-hover:border-[#facc15]">
            <SafeImage
              src="/images/vovinam-emblem.svg"
              alt="Huy hiệu CLB Vovinam Phường Tân Sơn Nhất"
              width={36}
              height={36}
              className="h-8 w-8 shrink-0"
            />
          </div>
          <span className="font-display text-base font-extrabold tracking-wide whitespace-nowrap text-[#facc15] xl:hidden">
            Vovinam TSN
          </span>
          <span className="hidden font-display text-base font-extrabold tracking-wide whitespace-nowrap text-[#facc15] xl:inline">
            Vovinam P. Tân Sơn Nhất
          </span>
        </Link>

        {/* Thanh Dock Liquid Glass Spotlight (Desktop) */}
        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          <LiquidGlassSpotlightNavigation
            items={primaryItems}
            secondaryItems={secondaryItems}
            activeId={activeId}
            onNavigate={handleNavigate}
            label="Điều hướng chính"
            labels="always"
            theme="dark"
            accent="#facc15"
            beam="#facc15"
            beamStrength={1.2}
            followPointer
            glass={{
              blur: 10,
              opacity: 0.85,
              saturation: 1.5,
              tint: "#051a3b",
              edge: 1,
              distortion: 18,
            }}
            style={
              {
                "--lgs-ink": "#f8fafc",
                "--lgs-light": "#facc15",
                "--lgs-shade": "#041836",
              } as CSSProperties
            }
          />
        </div>

        {/* Nút hành động bên phải */}
        <div className="hidden shrink-0 items-center xl:flex">
          {clubConfig.officialPhone ? (
            <a
              href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#facc15] px-4 py-2 text-[14px] font-bold text-[#07224d] shadow transition hover:bg-[#fde047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
              </span>
            </a>
          ) : (
            <Link
              href="/lien-he"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#facc15]/80 bg-[#0c3d8a] px-4 py-2 text-[14px] font-bold text-[#facc15] transition hover:bg-[#114ba6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Đăng ký học</span>
            </Link>
          )}
        </div>

        {/* Nút mở menu di động */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-white/30 text-white transition hover:bg-[#0c3d8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15] lg:hidden"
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
            {allNavItems.map((item) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center gap-3 whitespace-nowrap rounded-md px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "border-l-4 border-[#facc15] bg-[#07224d] font-bold text-[#facc15]"
                        : "text-slate-100 hover:bg-[#0c3d8a]"
                    }`}
                  >
                    <span className="h-5 w-5 shrink-0 [&>svg]:h-5 [&>svg]:w-5" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
