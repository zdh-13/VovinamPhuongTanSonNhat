"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

const navItems = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/gioi-thieu", label: "Giới thiệu", icon: Shield },
  { href: "/huan-luyen-vien", label: "Huấn luyện viên", icon: Users },
  { href: "/lop-hoc", label: "Lớp học", icon: Calendar },
  { href: "/tin-tuc", label: "Tin tức", icon: Newspaper },
  { href: "/thu-vien", label: "Thư viện", icon: Images },
  { href: "/lien-he", label: "Liên hệ", icon: Phone },
];

const PROXIMITY = 122;
const SPRING = 0.19;
const DAMPING = 0.7;

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const pointerXRef = useRef<number | null>(null);
  const focusIdxRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);
  const statesRef = useRef<Array<{ value: number; velocity: number }>>(
    navItems.map(() => ({ value: 0, velocity: 0 }))
  );

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mediaFine = window.matchMedia("(pointer: fine)");
    const mediaDesktop = window.matchMedia("(min-width: 1024px)");

    const canAnimate = () =>
      !mediaReduced.matches && mediaFine.matches && mediaDesktop.matches;

    const resetStyles = () => {
      itemRefs.current.forEach((el, i) => {
        statesRef.current[i] = { value: 0, velocity: 0 };
        if (el) {
          el.style.transform = "";
          el.style.paddingLeft = "";
          el.style.paddingRight = "";
        }
      });
    };

    const tick = () => {
      if (!canAnimate()) {
        resetStyles();
        animRef.current = null;
        return;
      }

      let activeMotion = false;
      const pointerX = pointerXRef.current;
      const focusIdx = focusIdxRef.current;

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        let target = 0;

        if (pointerX !== null) {
          const rect = el.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const dist = Math.abs(pointerX - center);
          target = smoothstep(clamp(1 - dist / PROXIMITY, 0, 1));
        } else if (focusIdx !== null) {
          const idxDist = Math.abs(focusIdx - i);
          if (idxDist === 0) target = 1;
          else if (idxDist === 1) target = 0.45;
        }

        const st = statesRef.current[i];
        st.velocity += (target - st.value) * SPRING;
        st.velocity *= DAMPING;
        st.value += st.velocity;

        if (Math.abs(st.velocity) > 0.001 || Math.abs(target - st.value) > 0.001) {
          activeMotion = true;
        }

        const v = clamp(st.value, 0, 1.1);
        const y = v * 3.5;
        const scale = 1 + v * 0.05;
        const extraPad = v * 4;

        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.paddingLeft = `${(11 + extraPad).toFixed(1)}px`;
        el.style.paddingRight = `${(11 + extraPad).toFixed(1)}px`;
      });

      if (activeMotion || pointerX !== null || focusIdx !== null) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        animRef.current = null;
      }
    };

    const startLoop = () => {
      if (animRef.current === null && canAnimate()) {
        animRef.current = requestAnimationFrame(tick);
      }
    };

    const dockEl = dockRef.current;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pointerXRef.current = e.clientX;
      startLoop();
    };
    const onPointerLeave = () => {
      pointerXRef.current = null;
      startLoop();
    };

    const onMediaChange = () => {
      if (!canAnimate()) resetStyles();
    };

    if (dockEl) {
      dockEl.addEventListener("pointermove", onPointerMove);
      dockEl.addEventListener("pointerleave", onPointerLeave);
    }
    mediaReduced.addEventListener("change", onMediaChange);
    mediaFine.addEventListener("change", onMediaChange);
    mediaDesktop.addEventListener("change", onMediaChange);

    return () => {
      if (dockEl) {
        dockEl.removeEventListener("pointermove", onPointerMove);
        dockEl.removeEventListener("pointerleave", onPointerLeave);
      }
      mediaReduced.removeEventListener("change", onMediaChange);
      mediaFine.removeEventListener("change", onMediaChange);
      mediaDesktop.removeEventListener("change", onMediaChange);
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#facc15]/25 bg-[#07224d]/95 text-white shadow-lg backdrop-blur-md">
      <div className="h-1 w-full bg-[#eab308]" />

      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand — Luôn nằm trên 1 hàng duy nhất, không bị đè bởi dock */}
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

        {/* Animated Top Dock (Desktop) — Mọi mục cùng nằm trên 1 hàng ngang */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden shrink-0 justify-center lg:flex"
        >
          <div
            ref={dockRef}
            className="flex flex-nowrap items-center gap-1 rounded-2xl border border-[#facc15]/30 bg-[#051a3b]/90 px-2 py-1.5 shadow-inner"
          >
            {navItems.map((item, idx) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={item.href}
                  onFocus={() => {
                    focusIdxRef.current = idx;
                  }}
                  onBlur={() => {
                    focusIdxRef.current = null;
                  }}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-[11px] py-1.5 text-[14px] font-semibold transition-colors will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15] ${
                    active
                      ? "bg-[#facc15] text-[#07224d] shadow-md"
                      : "text-slate-100 hover:bg-[#0c3d8a] hover:text-[#facc15]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Nút gọi nhanh — 1 hàng duy nhất, hiển thị từ xl trở lên để dock luôn thoáng */}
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
            {navItems.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center gap-3 whitespace-nowrap rounded-md px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "border-l-4 border-[#facc15] bg-[#07224d] font-bold text-[#facc15]"
                        : "text-slate-100 hover:bg-[#0c3d8a]"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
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
                className="flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#facc15] px-4 py-3 text-base font-bold text-[#07224d]"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>
                  Gọi ngay: {clubConfig.officialPhoneDisplay ?? clubConfig.officialPhone}
                </span>
              </a>
            ) : (
              <Link
                href="/lien-he"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#facc15]/80 bg-[#07224d] px-4 py-3 text-base font-bold text-[#facc15]"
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
