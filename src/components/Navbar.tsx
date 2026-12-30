"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, Images, Menu, Newspaper, Phone, Shield, Users, X } from "lucide-react";
import SafeImage from "@/components/SafeImage";

const navItems = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/gioi-thieu", label: "Giới thiệu", icon: Shield },
  { href: "/huan-luyen-vien", label: "Huấn luyện viên", icon: Users },
  { href: "/lop-hoc", label: "Lớp học", icon: CalendarDays },
  { href: "/tin-tuc", label: "Tin tức", icon: Newspaper },
  { href: "/thu-vien", label: "Thư viện", icon: Images },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 text-foreground shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-h-11 min-w-0 items-center gap-3 rounded-sm" onClick={() => setMobileOpen(false)}>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/70 bg-white p-1 shadow-sm">
            <SafeImage src="/images/logo.png" alt="Logo CLB Vovinam Phường Tân Sơn Nhất" width={40} height={40} className="h-10 w-10 object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-[11px] font-bold uppercase tracking-[0.2em] text-accent-dark">Việt Võ Đạo</span>
            <span className="block max-w-[220px] font-display text-sm font-extrabold leading-tight text-primary sm:text-base">
              Vovinam Phường <span className="whitespace-nowrap">Tân Sơn Nhất</span>
            </span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`inline-flex min-h-11 items-center gap-2 border-b-2 px-3 text-sm font-semibold transition-colors hover:bg-background hover:text-primary ${active ? "border-accent text-primary" : "border-transparent text-muted"}`}>
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Link href="/lien-he" className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-primary px-4 text-sm font-bold text-primary transition hover:bg-primary hover:text-white">
            <Phone className="h-4 w-4" aria-hidden="true" /> Liên hệ
          </Link>
          <Link href="/lop-hoc" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-dark">
            Xem lịch tập <span aria-hidden="true">→</span>
          </Link>
        </div>

        <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"} className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border text-primary transition hover:bg-background xl:hidden">
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Điều hướng di động" className="border-t border-border bg-surface px-4 py-3 xl:hidden">
          <ul className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return <li key={item.href}><Link href={item.href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center gap-3 border-l-2 px-4 font-semibold transition ${active ? "border-accent bg-background text-primary" : "border-transparent text-muted hover:bg-background hover:text-primary"}`}><item.icon className="h-4 w-4" aria-hidden="true" />{item.label}</Link></li>;
            })}
            <li className="sm:col-span-2"><Link href="/lien-he" onClick={() => setMobileOpen(false)} className="mt-2 flex min-h-12 items-center justify-center gap-2 bg-primary px-4 font-bold text-white"><Phone className="h-4 w-4" aria-hidden="true" />Liên hệ & đăng ký tập luyện</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
