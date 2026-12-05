export type ClassStatus = "Đang chiêu sinh" | "Sắp khai giảng" | "Tạm ngưng";

export interface MartialClass {
  id: string;
  name: string;
  instructor?: string;
  targetGroup: string;
  ageRange: string;
  status: ClassStatus;
  scheduleSummary: string;
  timeSlot?: string;
  location: string;
  contactPhone?: string;
  contactPhoneDisplay?: string;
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
    ageRange: "Từ 4 tuổi trở lên",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 2 – Thứ 4 – Thứ 6",
    timeSlot: "18:00 – 19:30",
    location:
      "Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)",
    contactPhone: "0932686725",
    contactPhoneDisplay: "0932 686 725 (HLV Nguyễn Thanh Bình)",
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
    ageRange: "Từ 4 tuổi trở lên",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 3 – Thứ 5 – Thứ 7",
    timeSlot: "18:00 – 19:30",
    location:
      "Trung tâm Cung ứng Dịch vụ công Phường Tân Sơn Nhất (18 Xuân Hồng, Phường Tân Sơn Nhất)",
    contactPhone: "0347868339",
    contactPhoneDisplay: "0347 868 339 (HLV Nguyễn Công Minh)",
    description:
      "Ca tập chính thức tối Thứ 3, 5, 7 do HLV Nguyễn Công Minh trực tiếp hướng dẫn, giúp học sinh, sinh viên và người đi làm rèn luyện sức khỏe, kỷ luật và kỹ năng tự vệ.",
    curriculum: [],
    isSample: false,
  },
  {
    id: "bay-hien-2-4-6",
    name: "Lớp Vovinam Thứ 2 – 4 – 6 (Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền)",
    instructor: "HLV Trần Việt Tài",
    targetGroup: "Thiếu nhi, Thanh thiếu niên & Người lớn",
    ageRange: "Từ 4 tuổi trở lên",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 2 – Thứ 4 – Thứ 6",
    timeSlot: "18:00 – 19:30",
    location:
      "Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền (292 Âu Cơ, Phường Bảy Hiền)",
    contactPhone: "0775102236",
    contactPhoneDisplay: "0775 102 236 (HLV Trần Việt Tài)",
    description:
      "Lớp tập Thứ 2, 4, 6 do HLV Trần Việt Tài trực tiếp đứng lớp tại Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền, 292 Âu Cơ, Phường Bảy Hiền.",
    curriculum: [],
    isSample: false,
  },
  {
    id: "bay-hien-3-5-7",
    name: "Lớp Vovinam Thứ 3 – 5 – 7 (Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền)",
    instructor: "HLV Trần Việt Tài",
    targetGroup: "Thiếu nhi, Thanh thiếu niên & Người lớn",
    ageRange: "Từ 4 tuổi trở lên",
    status: "Đang chiêu sinh",
    scheduleSummary: "Thứ 3 – Thứ 5 – Thứ 7",
    timeSlot: "18:00 – 19:30",
    location:
      "Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền (292 Âu Cơ, Phường Bảy Hiền)",
    contactPhone: "0775102236",
    contactPhoneDisplay: "0775 102 236 (HLV Trần Việt Tài)",
    description:
      "Lớp tập Thứ 3, 5, 7 do HLV Trần Việt Tài trực tiếp đứng lớp tại Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền, 292 Âu Cơ, Phường Bảy Hiền.",
    curriculum: [],
    isSample: false,
  },
];
