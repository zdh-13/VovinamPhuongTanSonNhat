export type MediaAlbum =
  | "Tất cả"
  | "Cơ sở vật chất"
  | "Võ phục & Đẳng cấp"
  | "Dụng cụ tập luyện"
  | "Biểu tượng Võ đạo";

export interface MediaItem {
  id: string;
  title: string;
  album: Exclude<MediaAlbum, "Tất cả">;
  imageUrl: string;
  caption: string;
  isSample: boolean;
}

/**
 * Thư viện hình ảnh đang chờ cập nhật hình ảnh chính thức của CLB.
 */
export const mediaItems: MediaItem[] = [];
