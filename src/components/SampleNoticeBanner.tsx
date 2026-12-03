import { Info } from "lucide-react";
import { clubConfig } from "@/data/club-config";

export default function SampleNoticeBanner() {
  if (!clubConfig.isSampleMode) return null;

  return (
    <div
      role="note"
      className="border-b border-[#eab308]/50 bg-[#fefce8] px-4 py-2.5 text-sm text-[#713f12]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2.5 text-center">
        <Info className="h-4 w-4 shrink-0 text-[#a16207]" aria-hidden="true" />
        <p>
          <strong>Phiên bản thử nghiệm (MVP):</strong> Một số nội dung lớp học,
          huấn luyện viên và tin tức hiện sử dụng dữ liệu mẫu minh họa. Thông
          tin chính thức chỉ hiển thị sau khi được Ban Chủ nhiệm CLB xác nhận.
        </p>
      </div>
    </div>
  );
}
