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

  return (
    <div>
      {/* Bộ lọc album kèm số lượng (đạt chuẩn kích thước chạm >= 44px) */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-sm font-bold text-[#041836]">Album:</span>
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
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a3678] focus-visible:ring-offset-2 ${
                active
                  ? "border-[#0a3678] bg-[#0a3678] text-white shadow-sm"
                  : "border-[#d4cfc4] bg-white text-[#14171c] hover:border-[#0a3678] hover:text-[#0a3678]"
              }`}
            >
              <span>{album}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#faf8f4] text-[#4f5663]"
                }`}
              >
                {countByAlbum(album)}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-10 text-center text-[#4f5663]">
          Chưa có hình ảnh trong album “{selectedAlbum}”.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-[#e2ddd3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full overflow-hidden border-b border-[#e2ddd3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a3678]"
                aria-label={`Phóng to hình ảnh: ${item.title}`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  width={640}
                  height={400}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-[#041836]/85 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xem lớn</span>
                </span>
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#eef3fa] px-2.5 py-0.5 text-xs font-bold text-[#0a3678]">
                    {item.album}
                  </span>
                  {item.isSample && (
                    <span className="text-xs italic text-[#9a6700]">
                      [Hình minh họa mẫu]
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-[#041836]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4f5663]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox hỗ trợ phím Escape và mũi tên trái/phải */}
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
              className="absolute top-3 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#041836] text-white shadow transition hover:bg-[#0a3678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e]"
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
                  className="absolute top-1/2 left-3 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#041836]/85 text-white transition hover:bg-[#041836] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % filtered.length)
                  }
                  aria-label="Ảnh tiếp theo"
                  className="absolute top-1/2 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-[#041836]/85 text-white transition hover:bg-[#041836] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b82e]"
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
              className="max-h-[68vh] w-full bg-[#faf8f4] object-contain"
            />

            <div className="border-t border-[#e2ddd3] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0a3678]">
                  {activeItem.album}
                </span>
                <span className="text-xs text-[#4f5663]">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </div>
              <h3 className="mt-1 text-xl font-bold text-[#041836]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#4f5663]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
