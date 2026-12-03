"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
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
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const filtered =
    selectedAlbum === "Tất cả"
      ? items
      : items.filter((item) => item.album === selectedAlbum);

  return (
    <div>
      {/* Bộ lọc album */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-bold text-[#06214a]">Album:</span>
        {albums.map((album) => {
          const active = selectedAlbum === album;
          return (
            <button
              key={album}
              type="button"
              onClick={() => setSelectedAlbum(album)}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${
                active
                  ? "border-[#0a3678] bg-[#0a3678] text-white"
                  : "border-[#d4cfc4] bg-white text-[#181b20] hover:border-[#0a3678] hover:text-[#0a3678]"
              }`}
            >
              {album}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#e2ddd3] bg-white p-8 text-center text-[#4f5663]">
          Chưa có hình ảnh trong album “{selectedAlbum}”.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-lg border border-[#e2ddd3] bg-white shadow-sm transition hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a3678]"
                aria-label={`Phóng to hình ảnh: ${item.title}`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  width={640}
                  height={400}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded bg-[#06214a]/85 px-2.5 py-1 text-xs font-bold text-white">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xem lớn</span>
                </span>
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0a3678]">
                    {item.album}
                  </span>
                  {item.isSample && (
                    <span className="text-[11px] italic text-[#9a6700]">
                      [Hình minh họa mẫu]
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-lg font-bold text-[#06214a]">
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

      {/* Lightbox xem ảnh lớn */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Đóng hộp xem ảnh"
              className="absolute top-3 right-3 z-10 rounded-full bg-[#06214a] p-2 text-white hover:bg-[#0a3678]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <SafeImage
              src={activeItem.imageUrl}
              alt={activeItem.title}
              width={800}
              height={500}
              className="max-h-[70vh] w-full object-contain bg-[#faf8f4]"
            />

            <div className="border-t border-[#e2ddd3] p-5">
              <span className="text-xs font-bold text-[#0a3678]">
                {activeItem.album}
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#06214a]">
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
