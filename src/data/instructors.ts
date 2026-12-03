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
 * - Chỉ hiển thị thông tin dạng văn bản (họ tên, chức vụ, cấp đai, chuyên môn, kinh nghiệm) khi được phép công bố.
 * - Tuyệt đối KHÔNG sử dụng ảnh chân dung, avatar hoặc hình ảnh nhận diện cá nhân.
 * - Các mục bên dưới được gắn nhãn `isSample: true` để minh họa giao diện trong giai đoạn phát triển MVP.
 */
export const instructors: Instructor[] = [
  {
    id: "hlv-01",
    fullName: "Huấn luyện viên trưởng (Hồ sơ mẫu 01)",
    position: "Chủ nhiệm CLB — Phụ trách chuyên môn chung",
    beltRank: "Hoàng đai Tam cấp",
    beltColor: "yellow",
    specialization: "Quyền pháp căn bản, Song luyện và Phương pháp sư phạm Võ đạo",
    experience: "Hơn 12 năm giảng dạy phong trào Vovinam học đường và cộng đồng",
    bio: "Phụ trách xây dựng giáo án rèn luyện phù hợp theo từng độ tuổi, đảm bảo kỷ luật tập luyện an toàn và giữ gìn tinh thần Võ Việt.",
    isSample: true,
  },
  {
    id: "hlv-02",
    fullName: "Huấn luyện viên lớp Thiếu nhi (Hồ sơ mẫu 02)",
    position: "Phó Chủ nhiệm — Phụ trách khối Thiếu nhi",
    beltRank: "Hoàng đai Nhị cấp",
    beltColor: "yellow",
    specialization: "Thể lực cơ bản, Đòn chân căn bản và Kỹ năng tự vệ lứa tuổi 6–11",
    experience: "Hơn 8 năm hướng dẫn các lớp võ thuật thiếu nhi tại địa phương",
    bio: "Chú trọng rèn luyện tư thế, phản xạ nhanh nhẹn, tính tự giác và lễ nghĩa cho các em nhỏ ngay từ những buổi đầu nhập môn.",
    isSample: true,
  },
  {
    id: "hlv-03",
    fullName: "Huấn luyện viên Tự vệ & Đối luyện (Hồ sơ mẫu 03)",
    position: "Huấn luyện viên chuyên trách — Khối Thanh thiếu niên & Người lớn",
    beltRank: "Hoàng đai Nhất cấp",
    beltColor: "yellow",
    specialization: "Kỹ thuật khóa gỡ tự vệ, Đối luyện và Bồi dưỡng thể lực",
    experience: "6 năm tham gia huấn luyện và hỗ trợ tổ chức các kỳ thi thăng cấp",
    bio: "Hướng dẫn các bài tập thực dụng giúp học viên nâng cao thể trạng, giải tỏa căng thẳng sau giờ học và giờ làm việc.",
    isSample: true,
  },
];
