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
 * Thư viện hình ảnh tuân thủ nghiêm ngặt PRD:
 * Chỉ bao gồm logo, biểu tượng, banner, minh họa cơ sở vật chất, võ phục và dụng cụ.
 * Không sử dụng ảnh chân dung hoặc hình ảnh nhận diện cá nhân.
 */
export const mediaItems: MediaItem[] = [
  {
    id: "media-01",
    title: "Không gian thảm tập tiêu chuẩn",
    album: "Cơ sở vật chất",
    imageUrl: "/images/facility-dojo.svg",
    caption:
      "Minh họa khu vực thảm tập lót đệm êm ái, đảm bảo an toàn khi thực hành kỹ thuật té ngã và đòn chân.",
    isSample: true,
  },
  {
    id: "media-02",
    title: "Võ phục Lam và Hệ thống đai Vovinam",
    album: "Võ phục & Đẳng cấp",
    imageUrl: "/images/uniform-vophuc.svg",
    caption:
      "Minh họa bộ võ phục xanh lam truyền thống cùng 4 màu đai chính: Lam đai, Hoàng đai, Hồng đai và Bạch đai.",
    isSample: true,
  },
  {
    id: "media-03",
    title: "Dụng cụ bổ trợ và Binh khí tập luyện",
    album: "Dụng cụ tập luyện",
    imageUrl: "/images/equipment-training.svg",
    caption:
      "Minh họa đích đá, côn gỗ và kiếm gỗ tập luyện dành cho các bài tập kỹ thuật và phản xạ.",
    isSample: true,
  },
  {
    id: "media-04",
    title: "Huy hiệu biểu trưng CLB Vovinam P. Tân Sơn Nhất",
    album: "Biểu tượng Võ đạo",
    imageUrl: "/images/vovinam-emblem.svg",
    caption:
      "Biểu tượng khiên võ đạo kết hợp vòng tròn âm dương Nhu – Cương và lá tre truyền thống.",
    isSample: true,
  },
  {
    id: "media-05",
    title: "Tinh thần Tre Việt — Cương nhu phối triển",
    album: "Biểu tượng Võ đạo",
    imageUrl: "/images/bamboo-spirit.svg",
    caption:
      "Hình tượng lũy tre biểu trưng cho ý chí kiên cường, mềm dẻo và gắn kết của người tập Vovinam.",
    isSample: true,
  },
  {
    id: "media-06",
    title: "Banner trang chủ CLB Vovinam",
    album: "Biểu tượng Võ đạo",
    imageUrl: "/images/hero-banner.svg",
    caption:
      "Thiết kế đồ họa nền xanh lam – vàng hoàng kim mang đậm bản sắc Võ Việt.",
    isSample: true,
  },
];
