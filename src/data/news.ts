export type NewsCategory =
  | "Hoạt động CLB"
  | "Thông báo"
  | "Kiến thức Võ đạo"
  | "Sự kiện & Thi đấu";

export interface NewsArticle {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  content: string[];
  isSample: boolean;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "gioi-thieu-tinh-than-cuong-nhu-phoi-trien-trong-vovinam",
    title: "Tìm hiểu triết lý “Cương nhu phối triển” trong môn phái Vovinam",
    category: "Kiến thức Võ đạo",
    publishedAt: "03/12/2026",
    excerpt:
      "Nguyên lý hài hòa giữa sức mạnh cương quyết và sự mềm dẻo linh hoạt là nền tảng tạo nên bản sắc riêng của Vovinam – Việt Võ Đạo.",
    coverImage: "/images/bamboo-spirit.svg",
    coverAlt: "Minh họa cây tre Việt biểu trưng tinh thần Cương nhu phối triển",
    content: [
      "Vovinam (Việt Võ Đạo) được cố Võ sư Sáng tổ Nguyễn Lộc sáng lập năm 1938 tại Hà Nội trên nền tảng võ và vật cổ truyền dân tộc, kết hợp tinh hoa võ học thế giới.",
      "Triết lý cốt lõi của môn phái là “Cương nhu phối triển” — không chỉ thiên về sức mạnh cơ bắp cứng rắn (cương), cũng không chỉ thuần túy né tránh mềm dẻo (nhu), mà biết kết hợp uyển chuyển tùy theo từng tình huống cụ thể.",
      "Hình tượng cây tre Việt Nam thường được nhắc đến như biểu trưng cho tinh thần ấy: thân tre dẻo dai trước gió bão nhưng kiên cường, ngay thẳng và gắn kết thành lũy.",
      "Tại Câu lạc bộ Vovinam Phường Tân Sơn Nhất, triết lý này được truyền tải qua từng buổi tập: rèn thân thể khỏe mạnh đi đôi với giữ tâm trí điềm tĩnh, khiêm nhường và sẵn sàng giúp đỡ cộng đồng.",
    ],
    isSample: true,
  },
  {
    slug: "thong-bao-cap-nhat-thong-tin-chinh-thuc-clb-phuong-tan-son-nhat",
    title: "Thông báo hoàn thiện cổng thông tin CLB Vovinam Phường Tân Sơn Nhất",
    category: "Thông báo",
    publishedAt: "02/12/2026",
    excerpt:
      "Trang web thông tin công khai của CLB đang được chuẩn bị để giúp phụ huynh, học sinh và người dân dễ dàng tra cứu lớp học và lịch tập.",
    coverImage: "/images/hero-banner.svg",
    coverAlt: "Biểu trưng cổng thông tin Câu lạc bộ Vovinam Phường Tân Sơn Nhất",
    content: [
      "Nhằm tập trung hóa thông tin về hoạt động tập luyện, các lớp học và lịch sinh hoạt tại địa phương, Câu lạc bộ Vovinam Phường Tân Sơn Nhất triển khai trang web thông tin công khai.",
      "Trang web giúp mọi người dân từ 6 đến 35 tuổi — bao gồm học sinh, sinh viên, người đi làm và quý phụ huynh — dễ dàng tìm hiểu về môn phái Vovinam trước khi liên hệ đăng ký.",
      "Trong giai đoạn hoàn thiện, các thông tin mẫu đang được rà soát để thay thế hoàn toàn bằng số điện thoại liên hệ, địa điểm và lịch tập đã được Ban Chủ nhiệm CLB xác nhận chính thức.",
    ],
    isSample: true,
  },
  {
    slug: "chuan-bi-vo-phuc-va-tac-phong-khi-tham-gia-tap-luyen",
    title: "Hướng dẫn chuẩn bị võ phục và tác phong cho môn sinh mới nhập môn",
    category: "Hoạt động CLB",
    publishedAt: "01/12/2026",
    excerpt:
      "Những lưu ý cơ bản về trang phục tập luyện, giữ gìn vệ sinh sân thảm và lễ nghi chào hỏi khi bước vào lớp Vovinam.",
    coverImage: "/images/uniform-vophuc.svg",
    coverAlt: "Minh họa võ phục xanh lam truyền thống của môn phái Vovinam",
    content: [
      "Võ phục màu xanh lam là nét nhận diện quen thuộc của môn sinh Vovinam trên khắp cả nước và quốc tế. Màu xanh tượng trưng cho hy vọng, hòa bình và ý chí vươn lên.",
      "Đối với môn sinh mới bắt đầu trong tuần đầu làm quen, học viên có thể mặc trang phục thể thao gọn gàng, thấm hút mồ hôi trước khi trang bị võ phục chính thức theo hướng dẫn của Huấn luyện viên.",
      "Trước mỗi buổi tập, môn sinh cần cắt ngắn móng tay, tháo bỏ trang sức hoặc vật sắc nhọn để đảm bảo an toàn tuyệt đối cho bản thân và bạn tập.",
      "Quan trọng hơn cả là tinh thần “Nghiêm lễ”: biết cúi chào Quốc kỳ, Tổ sư, Huấn luyện viên và đồng môn khi ra vào sân tập.",
    ],
    isSample: true,
  },
  {
    slug: "ren-luyen-the-luc-va-tu-ve-an-toan-cho-hoc-sinh",
    title: "Lợi ích của việc tập luyện Vovinam đối với học sinh và thanh thiếu niên",
    category: "Sự kiện & Thi đấu",
    publishedAt: "29/11/2026",
    excerpt:
      "Tập võ đều đặn không chỉ nâng cao sức bền và phản xạ tự vệ mà còn giúp học sinh rèn tính kỷ luật và giải tỏa áp lực học tập.",
    coverImage: "/images/facility-dojo.svg",
    coverAlt: "Minh họa không gian thảm tập luyện võ thuật an toàn",
    content: [
      "Trong nhịp sống đô thị bận rộn, việc dành thời gian vận động thể chất hợp lý là yếu tố quan trọng giúp học sinh và sinh viên phát triển cân đối.",
      "Các bài tập trong Vovinam kết hợp hài hòa giữa chạy bền, bật nhảy, kéo giãn cơ khớp và kỹ thuật phối hợp tay chân, giúp cải thiện tư thế và tăng cường sức đề kháng.",
      "Bên cạnh lợi ích thể chất, môi trường sinh hoạt CLB giúp các em rèn luyện sự tự tin, khả năng tập trung, tinh thần vượt khó và biết tôn trọng kỷ luật tập thể.",
    ],
    isSample: true,
  },
];
