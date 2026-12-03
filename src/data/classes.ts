export type ClassStatus = "Đang chiêu sinh" | "Sắp khai giảng" | "Tạm ngưng";

export interface MartialClass {
  id: string;
  name: string;
  targetGroup: string;
  ageRange: string;
  status: ClassStatus;
  scheduleSummary: string;
  timeSlot: string;
  location: string;
  description: string;
  curriculum: string[];
  isSample: boolean;
}

/**
 * Dữ liệu lớp học mẫu cho giai đoạn phát triển MVP.
 * Thể hiện đầy đủ 3 trạng thái theo PRD: Đang chiêu sinh, Sắp khai giảng, Tạm ngưng.
 */
export const martialClasses: MartialClass[] = [
  {
    id: "lop-thieu-nhi",
    name: "Lớp Vovinam Thiếu nhi",
    targetGroup: "Thiếu nhi",
    ageRange: "6 – 11 tuổi",
    status: "Đang chiêu sinh",
    scheduleSummary: "Lịch mẫu: Thứ 2 – Thứ 4 – Thứ 6 (Chờ xác nhận chính thức)",
    timeSlot: "17:30 – 19:00",
    location: "Điểm tập tại Phường Tân Sơn Nhất (Đang cập nhật địa chỉ chính thức)",
    description:
      "Xây dựng nền tảng thể lực, sự dẻo dai, kỷ luật và lễ phép cho học sinh tiểu học thông qua các bài tập vận động và kỹ thuật căn bản.",
    curriculum: [
      "Khởi động chuyên biệt phát triển chiều cao và độ linh hoạt",
      "Các thế tấn, đấm, đá và đỡ gạt căn bản",
      "Bài quyền Nhập môn và Khởi quyền",
      "Rèn luyện tác phong lễ nghĩa, tinh thần đồng đội",
    ],
    isSample: true,
  },
  {
    id: "lop-thanh-thieu-nien",
    name: "Lớp Thanh thiếu niên & Sinh viên",
    targetGroup: "Thanh thiếu niên & Sinh viên",
    ageRange: "12 – 22 tuổi",
    status: "Đang chiêu sinh",
    scheduleSummary: "Lịch mẫu: Thứ 3 – Thứ 5 – Thứ 7 (Chờ xác nhận chính thức)",
    timeSlot: "18:00 – 19:30",
    location: "Điểm tập tại Phường Tân Sơn Nhất (Đang cập nhật địa chỉ chính thức)",
    description:
      "Chương trình rèn luyện toàn diện từ căn bản đến nâng cao, kết hợp kỹ thuật quyền cước Vovinam, đòn chân và đối luyện an toàn.",
    curriculum: [
      "Hệ thống quyền pháp theo chương trình thi thăng cấp Lam đai",
      "Kỹ thuật phản đòn căn bản và khóa gỡ tự vệ",
      "Phát triển sức bền, tốc độ và bản lĩnh thi đấu phong trào",
      "Tìm hiểu đạo lý và lịch sử Việt Võ Đạo",
    ],
    isSample: true,
  },
  {
    id: "lop-tu-ve-nguoi-lon",
    name: "Lớp Tự vệ & Rèn luyện sức khỏe",
    targetGroup: "Người đi làm & Người lớn",
    ageRange: "18 – 35 tuổi",
    status: "Sắp khai giảng",
    scheduleSummary: "Dự kiến: Thứ 3 – Thứ 5 – Thứ 7 (Chờ xác nhận chính thức)",
    timeSlot: "19:30 – 21:00",
    location: "Điểm tập tại Phường Tân Sơn Nhất (Đang cập nhật địa chỉ chính thức)",
    description:
      "Thiết kế riêng cho người đi làm muốn rèn luyện thể lực, giải tỏa căng thẳng và trang bị kỹ năng tự vệ thực tế trong cuộc sống.",
    curriculum: [
      "Bài tập sức bền, cải thiện cột sống và độ dẻo dai",
      "Kỹ năng thoát hiểm, hóa giải tình huống bất ngờ",
      "Quyền pháp Vovinam cơ bản phù hợp người mới bắt đầu",
    ],
    isSample: true,
  },
  {
    id: "lop-nang-cao-hoi-dien",
    name: "Lớp Nâng cao & Hội diễn Kỹ thuật",
    targetGroup: "Môn sinh từ Lam đai trở lên",
    ageRange: "12 – 30 tuổi",
    status: "Tạm ngưng",
    scheduleSummary: "Tạm ngưng tiếp nhận học viên mới trong giai đoạn hiện tại",
    timeSlot: "Chưa mở lịch",
    location: "Điểm tập tại Phường Tân Sơn Nhất (Đang cập nhật địa chỉ chính thức)",
    description:
      "Lớp tập chuyên sâu kỹ thuật biểu diễn, đòn chân bay và binh khí truyền thống dành cho môn sinh đã có nền tảng vững.",
    curriculum: [
      "Đòn chân tấn công đặc trưng của Vovinam",
      "Song luyện và Đa luyện vũ khí",
      "Chuẩn bị chuyên môn cho các kỳ hội diễn phong trào",
    ],
    isSample: true,
  },
];
