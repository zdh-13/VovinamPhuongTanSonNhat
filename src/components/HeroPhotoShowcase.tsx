"use client";

import { useState } from "react";
import SafeImage from "@/components/SafeImage";

const heroPhotos = [
  {
    id: "thang-cap",
    label: "Kỳ thi thăng cấp 2026",
    src: "/images/events/thi-thang-cap-khoa-2-2026/01.jpg",
    alt: "Kỳ thi thăng cấp sơ đẳng mở rộng môn võ Vovinam Khóa 2 năm 2026 tại Phường Tân Sơn Nhất",
  },
  {
    id: "tri-an",
    label: "Tri ân 20/11/2026",
    src: "/images/events/tri-an-20-11-2026/01.jpg",
    alt: "Hoạt động tri ân Ngày Nhà giáo Việt Nam 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất",
  },
];

export default function HeroPhotoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = heroPhotos[activeIdx];

  return (
    <div className="space-y-3">
      <div className="group relative overflow-hidden rounded-2xl border-2 border-[#0c3d8a]/20 bg-white p-1.5 shadow-xl">
        <div className="overflow-hidden rounded-xl">
          <SafeImage
            key={current.id}
            src={current.src}
            alt={current.alt}
            width={960}
            height={640}
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Bộ chuyển ảnh sự kiện thật theo thao tác người dùng */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        {heroPhotos.map((photo, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={active}
              className={`min-h-[38px] rounded-full border px-3.5 py-1 text-sm font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c3d8a] ${
                active
                  ? "border-[#0c3d8a] bg-[#0c3d8a] text-white shadow-sm"
                  : "border-[#cbd5e1] bg-white/90 text-[#0f172a] hover:border-[#0c3d8a] hover:text-[#0c3d8a]"
              }`}
            >
              {photo.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
