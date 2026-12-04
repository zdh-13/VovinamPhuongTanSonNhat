export interface Instructor {
  id: string;
  fullName: string;
  position: string;
  beltRank: string;
  beltColor: "yellow" | "red" | "blue";
  specialization: string;
  experience: string;
  bio: string;
  isSample: boolean;
}

/**
 * Lưu ý tuân thủ PRD:
 * - Chỉ hiển thị thông tin dạng văn bản khi được phép công bố.
 * - Tuyệt đối KHÔNG sử dụng ảnh chân dung, avatar hoặc hình ảnh nhận diện cá nhân.
 */
export const instructors: Instructor[] = [
  {
    id: "hlv-nguyen-thanh-binh",
    fullName: "HLV Nguyễn Thanh Bình",
    position: "Huấn luyện viên phụ trách Ca Thứ 2 – Thứ 4 – Thứ 6",
    beltRank: "Hoàng đai",
    beltColor: "yellow",
    specialization: "Huấn luyện kỹ thuật Vovinam căn bản, quyền pháp và tự vệ",
    experience: "Phụ trách giảng dạy định kỳ khung giờ 18:00 – 19:30",
    bio: "Trực tiếp đứng lớp các buổi tối Thứ 2, Thứ 4, Thứ 6 tại điểm tập 18 Xuân Hồng, Phường Tân Sơn Nhất.",
    isSample: false,
  },
  {
    id: "hlv-nguyen-cong-minh",
    fullName: "HLV Nguyễn Công Minh",
    position: "Huấn luyện viên phụ trách Ca Thứ 3 – Thứ 5 – Thứ 7",
    beltRank: "Hoàng đai",
    beltColor: "yellow",
    specialization: "Huấn luyện thể lực, kỹ thuật nhập môn và đối luyện",
    experience: "Phụ trách giảng dạy định kỳ khung giờ 18:00 – 19:30",
    bio: "Trực tiếp đứng lớp các buổi tối Thứ 3, Thứ 5, Thứ 7 tại điểm tập 18 Xuân Hồng, Phường Tân Sơn Nhất.",
    isSample: false,
  },
];
