import { Info } from "lucide-react";
import { clubConfig } from "@/data/club-config";

export default function SampleNoticeBanner() {
  if (!clubConfig.isSampleMode) return null;

  return (
    <div
      role="note"
      className="border-b border-[#e5b82e]/50 bg-[#fef9e7] px-4 py-2 text-xs text-[#6b4c00] sm:text-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center">
        <Info className="h-4 w-4 shrink-0 text-[#9a6700]" aria-hidden="true" />
        <p>
          <strong>Phiên bản thử nghiệm (MVP):</strong> Một số nội dung lớp học,
          huấn luyện viên và tin tức hiện đang sử dụng dữ liệu mẫu minh họa.
          Thông tin chính thức (số điện thoại, địa chỉ, lịch tập) chỉ hiển thị
          sau khi được Ban Chủ nhiệm CLB xác nhận.
        </p>
      </div>
    </div>
  );
}
