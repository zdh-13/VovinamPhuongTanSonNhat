"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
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
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#145BD2]/90 text-white shadow-lg backdrop-blur-xl">
      <div className="h-1 w-full bg-[#FFFF00]" />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        {/* Thương hiệu CLB — 1 hàng duy nhất */}
        <Link
          href="/"
          className="group flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFF00]"
          onClick={() => setMobileOpen(false)}
        >
          <div className="rounded-lg border border-[#FFFF00]/50 bg-[#145BD2] p-1 transition group-hover:border-[#FFFF00]">
            <SafeImage
              src="/images/logo.png"
              alt="Logo CLB Vovinam Phường Tân Sơn Nhất"
              width={36}
              height={36}
              className="h-8 w-8 shrink-0 object-contain"
            />
          </div>
          <span className="font-display text-[15px] font-extrabold leading-tight tracking-wide text-[#FFFF00] xl:hidden">
            Vovinam
            <br className="sm:hidden lg:block" />{" "}
            <span className="whitespace-nowrap">Phường Tân Sơn Nhất</span>
          </span>
          <span className="hidden font-display text-base font-extrabold tracking-wide whitespace-nowrap text-[#FFFF00] xl:inline">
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
            accent="#FFFF00"
            beam="#FFFF00"
            beamStrength={1.2}
            followPointer
            glass={{
              blur: 10,
              opacity: 0.85,
              saturation: 1.5,
              tint: "#0e439e",
              edge: 1,
              distortion: 18,
            }}
            style={
              {
                "--lgs-ink": "#f8fafc",
                "--lgs-light": "#FFFF00",
                "--lgs-shade": "#041836",
              } as CSSProperties
            }
          />
        </div>

        {/* Nút gọi nhanh chỉ hiển thị khi đã có số điện thoại chính thức */}
        {clubConfig.officialPhone && (
          <div className="hidden shrink-0 items-center xl:flex">
            <a
              href={`tel:${clubConfig.officialPhone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FFFF00] px-4 py-2 text-[14px] font-bold text-[#145BD2] shadow transition hover:bg-[#ffff66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
              </span>
            </a>
          </div>
        )}

        {/* Nút mở menu di động */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-white/30 text-white transition hover:bg-[#145BD2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFF00] lg:hidden"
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
          className="border-t border-white/15 bg-[#0e439e] px-4 py-4 lg:hidden"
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
                        ? "border-l-4 border-[#FFFF00] bg-[#145BD2] font-bold text-[#FFFF00]"
                        : "text-slate-100 hover:bg-[#145BD2]"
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
