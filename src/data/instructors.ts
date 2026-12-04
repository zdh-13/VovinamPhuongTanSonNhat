export interface Instructor {
  id: string;
  fullName: string;
  position: string;
  beltRank: string;
  beltColor: "yellow" | "red" | "blue";
  specialization?: string;
  experience?: string;
  bio?: string;
  isSample: boolean;
}

/**
 * Lưu ý tuân thủ PRD:
 * - Chỉ hiển thị thông tin dạng văn bản khi được phép công bố.
 * - Tuyệt đối KHÔNG sử dụng ảnh chân dung, avatar hoặc hình ảnh nhận diện cá nhân.
 */
export const instructors: Instructor[] = [
  {
    id: "vs-ton-nu-quynh-mai",
    fullName: "Võ sư Tôn Nữ Quỳnh Mai",
    position: "HLV Trưởng — CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "HLV Trưởng",
    beltColor: "red",
    isSample: false,
  },
  {
    id: "hlv-nguyen-thanh-binh",
    fullName: "HLV Nguyễn Thanh Bình",
    position: "Huấn luyện viên phụ trách Ca Thứ 2 – Thứ 4 – Thứ 6",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    experience: "Phụ trách giảng dạy định kỳ khung giờ 18:00 – 19:30",
    bio: "Trực tiếp đứng lớp các buổi tối Thứ 2, Thứ 4, Thứ 6 tại điểm tập 18 Xuân Hồng, Phường Tân Sơn Nhất. Liên hệ: 0932 686 725.",
    isSample: false,
  },
  {
    id: "hlv-nguyen-cong-minh",
    fullName: "HLV Nguyễn Công Minh",
    position: "Huấn luyện viên phụ trách Ca Thứ 3 – Thứ 5 – Thứ 7",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    experience: "Phụ trách giảng dạy định kỳ khung giờ 18:00 – 19:30",
    bio: "Trực tiếp đứng lớp các buổi tối Thứ 3, Thứ 5, Thứ 7 tại điểm tập 18 Xuân Hồng, Phường Tân Sơn Nhất.",
    isSample: false,
  },
  {
    id: "hlv-nguyen-vu-duy-tan",
    fullName: "HLV Nguyễn Vũ Duy Tân",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    isSample: false,
  },
  {
    id: "hlv-tran-viet-anh",
    fullName: "HLV Trần Việt Anh",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    isSample: false,
  },
  {
    id: "hlv-tran-viet-tai",
    fullName: "HLV Trần Việt Tài",
    position:
      "Huấn luyện viên phụ trách lớp Thứ 2 – 4 – 6 & Thứ 3 – 5 – 7 (Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền)",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    bio: "Trực tiếp đứng lớp tại Trung tâm Cung ứng Dịch vụ công Phường Bảy Hiền — 292 Âu Cơ, Phường Bảy Hiền. Liên hệ: 0775 102 236.",
    isSample: false,
  },
  {
    id: "hlv-duong-dinh-huy",
    fullName: "HLV Dương Đình Huy",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhất cấp",
    beltColor: "yellow",
    isSample: false,
  },
  {
    id: "hlv-nguyen-trong-hieu",
    fullName: "HLV Nguyễn Trọng Hiếu",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhất cấp",
    beltColor: "yellow",
    isSample: false,
  },
  {
    id: "hlv-nguyen-van-thai-hoa",
    fullName: "HLV Nguyễn Văn Thái Hoà",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhất cấp",
    beltColor: "yellow",
    isSample: false,
  },
  {
    id: "hlv-nguyen-tan-ky",
    fullName: "HLV Nguyễn Tấn Kỳ",
    position: "Huấn luyện viên CLB Vovinam Phường Tân Sơn Nhất",
    beltRank: "Hoàng đai Nhất cấp",
    beltColor: "yellow",
    isSample: false,
  },
];
