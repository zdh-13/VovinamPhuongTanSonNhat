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
    curriculum: [],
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
    curriculum: [],
    isSample: false,
  },
];
