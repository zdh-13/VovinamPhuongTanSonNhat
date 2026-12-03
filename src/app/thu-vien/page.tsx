import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MediaGalleryClient from "@/components/MediaGalleryClient";
import { mediaItems } from "@/data/media";

export const metadata: Metadata = {
  title: "Thư viện hình ảnh",
  description:
    "Hình ảnh minh họa cơ sở vật chất, võ phục, dụng cụ tập luyện và biểu tượng của CLB Vovinam Phường Tân Sơn Nhất.",
};

export default function MediaPage() {
  return (
    <div>
      <PageHeader
        title="Thư viện hình ảnh"
        subtitle="Tổng hợp hình ảnh minh họa về không gian thảm tập, võ phục truyền thống, dụng cụ bổ trợ và biểu tượng Võ Việt."
        breadcrumbLabel="Thư viện"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-white p-5 text-base text-[#334155]">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#0c3d8a]" aria-hidden="true" />
          <p>
            Tuân thủ chính sách bảo mật và quyền riêng tư: thư viện chỉ trưng
            bày hình ảnh biểu tượng, cơ sở vật chất, trang phục và dụng cụ tập
            luyện — không đăng tải ảnh chân dung nhận diện cá nhân.
          </p>
        </div>

        <MediaGalleryClient items={mediaItems} />
      </div>
    </div>
  );
}
