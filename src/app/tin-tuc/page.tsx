import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NewsListClient from "@/components/NewsListClient";
import { newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Tin tức & Sự kiện",
  description:
    "Cập nhật tin tức hoạt động, thông báo lớp học và kiến thức Vovinam – Việt Võ Đạo tại CLB Phường Tân Sơn Nhất.",
};

export default function NewsPage() {
  return (
    <div>
      <PageHeader
        title="Tin tức & Sự kiện"
        subtitle="Tổng hợp thông báo, hoạt động tập luyện và kiến thức võ đạo dành cho môn sinh và phụ huynh quan tâm."
        breadcrumbLabel="Tin tức"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <NewsListClient articles={newsArticles} />
      </div>
    </div>
  );
}
