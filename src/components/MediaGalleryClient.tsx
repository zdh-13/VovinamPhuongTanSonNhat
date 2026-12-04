"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { MediaAlbum, MediaItem } from "@/data/media";
import SafeImage from "@/components/SafeImage";

interface MediaGalleryClientProps {
  items: MediaItem[];
}

const albums: MediaAlbum[] = [
  "Tất cả",
  "Cơ sở vật chất",
  "Võ phục & Đẳng cấp",
  "Dụng cụ tập luyện",
  "Biểu tượng Võ đạo",
];

export default function MediaGalleryClient({ items }: MediaGalleryClientProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<MediaAlbum>("Tất cả");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    selectedAlbum === "Tất cả"
      ? items
      : items.filter((item) => item.album === selectedAlbum);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filtered.length]);

  const countByAlbum = (album: MediaAlbum) =>
    album === "Tất cả"
      ? items.length
      : items.filter((i) => i.album === album).length;

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center text-base text-[#475569]">
        Thư viện hình ảnh đang được Ban Chủ nhiệm CLB cập nhật và sẽ đăng tải trong thời gian tới.
      </div>
    );
  }

  return (
    <div>
      {/* Bộ lọc album */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-base font-bold text-[#145BD2]">Album:</span>
        {albums.map((album) => {
          const active = selectedAlbum === album;
          return (
            <button
              key={album}
              type="button"
              onClick={() => {
                setSelectedAlbum(album);
                setActiveIndex(null);
              }}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-base font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2] focus-visible:ring-offset-2 ${
                active
                  ? "border-[#145BD2] bg-[#145BD2] text-white shadow-sm"
                  : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#145BD2] hover:text-[#145BD2]"
              }`}
            >
              <span>{album}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-sm ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#f1f5f9] text-[#475569]"
                }`}
              >
                {countByAlbum(album)}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center text-base text-[#475569]">
          Chưa có hình ảnh trong album “{selectedAlbum}”.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full overflow-hidden border-b border-[#e2e8f0] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BD2]"
                aria-label={`Phóng to hình ảnh: ${item.title}`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  width={640}
                  height={400}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#145BD2]/90 px-3 py-1 text-sm font-bold text-white">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span>Xem lớn</span>
                </span>
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#eff6ff] px-2.5 py-0.5 text-sm font-semibold text-[#145BD2]">
                    {item.album}
                  </span>
                  {item.isSample && (
                    <span className="text-sm italic text-[#854d0e]">
                      [Mẫu]
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 font-display text-lg font-bold text-[#145BD2]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Đóng hộp xem ảnh"
              className="absolute top-3 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#145BD2] text-white shadow transition hover:bg-[#145BD2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFF00]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + filtered.length) % filtered.length
                    )
                  }
                  aria-label="Ảnh trước"
                  className="absolute top-1/2 left-3 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#145BD2]/90 text-white transition hover:bg-[#145BD2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFF00]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % filtered.length)
                  }
                  aria-label="Ảnh tiếp theo"
                  className="absolute top-1/2 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#145BD2]/90 text-white transition hover:bg-[#145BD2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFF00]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <SafeImage
              src={activeItem.imageUrl}
              alt={activeItem.title}
              width={800}
              height={500}
              className="max-h-[68vh] w-full bg-[#f8fafc] object-contain"
            />

            <div className="border-t border-[#e2e8f0] p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[#145BD2]">
                  {activeItem.album}
                </span>
                <span className="text-[#475569]">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#145BD2]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-base text-[#334155]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
