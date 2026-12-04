export type ClassStatus = "Đang chiêu sinh" | "Sắp khai giảng" | "Tạm ngưng";

export interface MartialClass {
  id: string;
  name: string;
  instructor?: string;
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

export const martialClasses: MartialClass[] = [
  {
    id: "ca-2-4-6",
    name: "Lớp Vovinam Ca Thứ 2 – 4 – 6",
    instructor: "HLV Nguyễn Thanh Bình",
    targetGroup: "Thiếu nhi, Thanh thiếu niên & Người lớn",
    ageRange: "6 – 35 tuổi",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 2 – Thứ 4 – Thứ 6",
    timeSlot: "18:00 – 19:30",
    location: "18 Xuân Hồng, Phường Tân Sơn Nhất",
    description:
      "Ca tập chính thức tối Thứ 2, 4, 6 do HLV Nguyễn Thanh Bình trực tiếp phụ trách, phù hợp cho học viên mới nhập môn lẫn môn sinh rèn luyện nâng cao thể lực và kỹ thuật Vovinam.",
    curriculum: [
      "Khởi động chuyên biệt, rèn luyện thể lực và độ dẻo dai",
      "Các thế tấn, đấm, đá, đỡ gạt và phản đòn căn bản",
      "Hệ thống bài quyền Vovinam theo cấp đai",
      "Kỹ năng tự vệ thực tế và tác phong lễ nghĩa Võ Việt",
    ],
    isSample: false,
  },
  {
    id: "ca-3-5-7",
    name: "Lớp Vovinam Ca Thứ 3 – 5 – 7",
    instructor: "HLV Nguyễn Công Minh",
    targetGroup: "Thiếu nhi, Thanh thiếu niên & Người lớn",
    ageRange: "6 – 35 tuổi",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 3 – Thứ 5 – Thứ 7",
    timeSlot: "18:00 – 19:30",
    location: "18 Xuân Hồng, Phường Tân Sơn Nhất",
    description:
      "Ca tập chính thức tối Thứ 3, 5, 7 do HLV Nguyễn Công Minh trực tiếp hướng dẫn, giúp học sinh, sinh viên và người đi làm rèn luyện sức khỏe, kỷ luật và kỹ năng tự vệ.",
    curriculum: [
      "Bài tập sức bền, phản xạ và cân bằng cơ thể",
      "Kỹ thuật căn bản, nhập môn quyền và đối luyện an toàn",
      "Các đòn khóa gỡ tự vệ phù hợp từng lứa tuổi",
      "Chuẩn bị chuyên môn cho các kỳ thi thăng cấp",
    ],
    isSample: false,
  },
  {
    id: "lop-tu-ve-nguoi-lon",
    name: "Lớp Tự vệ & Rèn luyện sức khỏe",
    targetGroup: "Người đi làm & Người lớn",
    ageRange: "18 – 35 tuổi",
    status: "Sắp khai giảng",
    scheduleSummary: "Dự kiến: Thứ 3 – Thứ 5 – Thứ 7 (Chờ xác nhận)",
    timeSlot: "19:30 – 21:00",
    location: "18 Xuân Hồng, Phường Tân Sơn Nhất",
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
    location: "18 Xuân Hồng, Phường Tân Sơn Nhất",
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
