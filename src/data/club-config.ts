export interface ClubConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /**
   * Số điện thoại chính thức của CLB.
   * Đặt `null` nếu chưa được Ban Chủ nhiệm xác nhận (theo quy tắc PRD: không hiển thị số giả hoặc placeholder).
   * Khi có số chính thức, thay bằng chuỗi số điện thoại, ví dụ: "0901234567".
   */
  officialPhone: string | null;
  officialPhoneDisplay: string | null;
  /**
   * Địa chỉ điểm tập chính thức. Đặt `null` nếu chưa xác nhận.
   */
  officialAddress: string | null;
  /**
   * Ghi chú lịch tập chung khi lịch chi tiết chưa được xác nhận.
   */
  scheduleNotice: string;
  /**
   * Cờ đánh dấu phiên bản đang sử dụng dữ liệu mẫu minh họa trong giai đoạn phát triển MVP.
   */
  isSampleMode: boolean;
  /**
   * Liên kết mạng xã hội chính thức (nếu có). Đặt `null` nếu chưa thiết lập.
   */
  socialLinks: {
    facebook: string | null;
    youtube: string | null;
  };
}

export const clubConfig: ClubConfig = {
  name: "Câu lạc bộ Vovinam Phường Tân Sơn Nhất",
  shortName: "Vovinam P. Tân Sơn Nhất",
  tagline: "Võ Việt — Tự hào tinh thần Việt Nam.",
  description:
    "Trang thông tin chính thức giới thiệu Câu lạc bộ Vovinam Phường Tân Sơn Nhất, nơi rèn luyện sức khỏe, kỹ năng tự vệ và hun đúc tinh thần Việt Võ Đạo cho mọi lứa tuổi.",
  officialPhone: null,
  officialPhoneDisplay: null,
  officialAddress: null,
  scheduleNotice:
    "Lịch tập chính thức và địa điểm sinh hoạt đang được Ban Chủ nhiệm CLB cập nhật sau khi hoàn tất xác nhận. Quý phụ huynh và học viên vui lòng liên hệ trực tiếp qua điện thoại khi số liên hệ chính thức được công bố.",
  isSampleMode: true,
  socialLinks: {
    facebook: null,
    youtube: null,
  },
};

export interface BeltRankInfo {
  name: string;
  colorHex: string;
  textHex: string;
  borderHex?: string;
  meaning: string;
  levels: string;
}

export const vovinamBeltSystem: BeltRankInfo[] = [
  {
    name: "Lam đai (Đai xanh)",
    colorHex: "#145BD2",
    textHex: "#FFFFFF",
    meaning:
      "Tượng trưng cho màu xanh hy vọng của biển cả và bầu trời, biểu thị người môn sinh bắt đầu bước vào con đường rèn luyện Võ đạo.",
    levels: "Tự vệ nhập môn, Lam đai, Lam đai Nhất – Nhị – Tam cấp",
  },
  {
    name: "Hoàng đai (Đai vàng)",
    colorHex: "#FFFF00",
    textHex: "#181B20",
    meaning:
      "Tượng trưng cho màu da Việt và tinh hoa Võ đạo đã thấm sâu vào tâm thân, bước vào hàng ngũ Huấn luyện viên.",
    levels: "Hoàng đai, Hoàng đai Nhất – Nhị – Tam cấp",
  },
  {
    name: "Hồng đai (Đai đỏ)",
    colorHex: "#EF4444",
    textHex: "#FFFFFF",
    meaning:
      "Tượng trưng cho nhiệt huyết, máu đỏ và tâm huyết cống hiến trọn đời cho sự nghiệp phát triển môn phái.",
    levels: "Chuẩn Hồng đai, Hồng đai Nhất – Lục cấp",
  },
  {
    name: "Bạch đai (Đai trắng)",
    colorHex: "#F8FAFC",
    textHex: "#181B20",
    borderHex: "#94A3B8",
    meaning:
      "Tượng trưng cho sự tinh khiết, vô cùng và đỉnh cao của Võ đạo — dành cho Chưởng môn môn phái.",
    levels: "Bạch đai Chưởng môn",
  },
];
