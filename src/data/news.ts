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
  gallery?: Array<{
    src: string;
    alt: string;
  }>;
  content: string[];
  isSample: boolean;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "tri-an-ngay-nha-giao-viet-nam-20-11-2026",
    title:
      "Hoạt động Tri ân Ngày Nhà giáo Việt Nam 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất",
    category: "Hoạt động CLB",
    publishedAt: "20/11/2026",
    excerpt:
      "Các môn sinh CLB Vovinam Phường Tân Sơn Nhất tổ chức buổi gặp mặt thân mật, gửi lời tri ân sâu sắc đến đội ngũ Võ sư, Huấn luyện viên nhân dịp 20/11/2026.",
    coverImage: "/images/events/tri-an-20-11-2026/01.jpg",
    coverAlt:
      "Hoạt động tri ân Ngày Nhà giáo Việt Nam 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất",
    gallery: [
      {
        src: "/images/events/tri-an-20-11-2026/01.jpg",
        alt: "Khoảnh khắc tri ân 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất - Ảnh 1",
      },
      {
        src: "/images/events/tri-an-20-11-2026/02.jpg",
        alt: "Khoảnh khắc tri ân 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất - Ảnh 2",
      },
      {
        src: "/images/events/tri-an-20-11-2026/03.jpg",
        alt: "Khoảnh khắc tri ân 20/11/2026 tại CLB Vovinam Phường Tân Sơn Nhất - Ảnh 3",
      },
    ],
    content: [
      "Nhân dịp kỷ niệm Ngày Nhà giáo Việt Nam 20/11/2026, tập thể môn sinh Câu lạc bộ Vovinam Phường Tân Sơn Nhất đã tổ chức hoạt động tri ân nhằm bày tỏ lòng biết ơn đối với các Võ sư và Huấn luyện viên — những người thầy tận tâm truyền dạy võ thuật và đạo lý làm người.",
      "Trong tinh thần “Tôn sư trọng đạo” của môn phái Vovinam – Việt Võ Đạo, buổi sinh hoạt diễn ra trong không khí ấm áp, gắn kết giữa các thế hệ học viên và ban huấn luyện.",
      "Đây cũng là dịp để các môn sinh cùng nhìn lại chặng đường rèn luyện vừa qua, tiếp thêm động lực giữ vững kỷ luật, chăm chỉ tập luyện và lan tỏa tinh thần Võ Việt tại địa phương.",
    ],
    isSample: false,
  },
  {
    slug: "ky-thi-thang-cap-so-dang-mo-rong-khoa-2-nam-2026",
    title:
      "Phường Tân Sơn Nhất: Tổ chức Kỳ thi thăng cấp sơ đẳng mở rộng môn võ Vovinam Việt Võ Đạo — Khóa 2 năm 2026",
    category: "Hoạt động CLB",
    publishedAt: "19/07/2026",
    excerpt:
      "Chiều ngày 19/7, tại Trung tâm Cung ứng dịch vụ công phường Tân Sơn Nhất, Bộ môn Vovinam - Việt Võ Đạo phường Tân Sơn Nhất đã tổ chức Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026.",
    coverImage: "/images/events/thi-thang-cap-khoa-2-2026/01.jpg",
    coverAlt:
      "Kỳ thi thăng cấp sơ đẳng mở rộng môn võ Vovinam Việt Võ Đạo Khóa 2 năm 2026 tại phường Tân Sơn Nhất",
    gallery: [
      {
        src: "/images/events/thi-thang-cap-khoa-2-2026/01.jpg",
        alt: "Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026 - Ảnh 1",
      },
      {
        src: "/images/events/thi-thang-cap-khoa-2-2026/02.jpg",
        alt: "Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026 - Ảnh 2",
      },
      {
        src: "/images/events/thi-thang-cap-khoa-2-2026/03.jpg",
        alt: "Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026 - Ảnh 3",
      },
      {
        src: "/images/events/thi-thang-cap-khoa-2-2026/04.jpg",
        alt: "Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026 - Ảnh 4",
      },
      {
        src: "/images/events/thi-thang-cap-khoa-2-2026/05.jpg",
        alt: "Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026 - Ảnh 5",
      },
    ],
    content: [
      "Chiều ngày 19-7, tại Trung tâm Cung ứng dịch vụ công phường Tân Sơn Nhất, Bộ môn Vovinam - Việt Võ Đạo phường Tân Sơn Nhất đã tổ chức Kỳ thi thăng cấp sơ đẳng mở rộng Khóa 2 năm 2026. Đối tượng tham gia dự thi bao gồm các võ sinh đang tập luyện tại các câu lạc bộ và lực lượng dân quân tự vệ thuộc Ban CHQS các phường trên địa bàn.",
      "Đến tham dự lễ khai mạc có sự hiện diện của các vị đại biểu và võ sư: Thiếu tướng Vũ Văn Điền, Ủy viên Ban Thường vụ Thành ủy, Tư lệnh Bộ Tư lệnh Thành phố Hồ Chí Minh, Chánh sự Hội đồng Võ sư Chưởng quản môn phái Vovinam Việt Võ Đạo, Phó Chủ tịch Liên đoàn Vovinam Việt Nam; Võ sư Trần Văn Mỹ, Chánh Chưởng quản môn phái Vovinam Việt Võ Đạo, Chủ tịch Liên đoàn Vovinam Việt Nam; PGS, TS Võ Thành Lâm, Phó Chủ tịch Liên đoàn Vovinam Việt Nam; Võ sư Nguyễn Hoàng Hiệp, Chủ tịch Liên đoàn Vovinam Việt Võ Đạo Thành phố Hồ Chí Minh. Cùng dự còn có đại diện lãnh đạo Trung tâm Cung ứng dịch vụ công phường Tân Sơn Nhất, chỉ huy Ban CHQS các phường cùng đông đảo các võ sư, huấn luyện viên, phụ huynh và học viên.",
      "Phát biểu chỉ đạo tại buổi lễ, Thiếu tướng, Võ sư Vũ Văn Điền đã biểu dương Bộ môn Vovinam phường Tân Sơn Nhất trong việc chủ động phối hợp với các cơ quan, đơn vị nhằm duy trì, phát triển phong trào, đồng thời tổ chức kỳ thi bảo đảm đúng quy chế, nghiêm túc và khách quan.",
      "Đồng chí Tư lệnh Bộ Tư lệnh Thành phố nhấn mạnh, Vovinam là môn võ dân tộc mang đậm bản sắc văn hóa Việt Nam. Môn võ này không chỉ góp phần rèn luyện sức khỏe, ý chí, bản lĩnh, tinh thần thượng võ mà còn giáo dục truyền thống yêu nước, lòng tự hào dân tộc, tính kỷ luật và tinh thần đoàn kết cho thế hệ trẻ.",
      "Đối với lực lượng DQTV, Thiếu tướng Vũ Văn Điền khẳng định việc duy trì luyện tập Vovinam có ý nghĩa thiết thực trong nâng cao thể lực, kỹ năng võ thuật, đáp ứng yêu cầu huấn luyện, sẵn sàng chiến đấu và thực hiện nhiệm vụ quân sự, quốc phòng địa phương. Qua đó, đồng chí đề nghị Ban CHQS các phường tiếp tục phối hợp tổ chức luyện tập chặt chẽ, duy trì và nhân rộng mô hình luyện tập võ thuật này để góp phần xây dựng lực lượng vững mạnh toàn diện, đáp ứng yêu cầu nhiệm vụ trong tình hình mới.",
      "Trong khuôn khổ chương trình, Ban Tổ chức đã trao quà lưu niệm đến các đại biểu và trao kỷ niệm chương cho Ban CHQS 6 phường bao gồm: Tân Sơn Nhất, Tân Sơn Hòa, Tân Hòa, Bảy Hiền, Tân Bình và Tân Sơn nhằm ghi nhận sự tích cực phối hợp xây dựng, phát triển phong trào Vovinam trong lực lượng dân quân tự vệ. Ban Tổ chức cũng đã tiến hành trao giấy chứng nhận hoàn thành khóa huấn luyện võ thuật cho các chiến sĩ dân quân tự vệ của các đơn vị.",
      "Ngay sau lễ khai mạc, Hội đồng giám khảo đã tiến hành kiểm tra các nội dung chuyên môn theo quy định của Liên đoàn Vovinam Việt Võ Đạo Thành phố Hồ Chí Minh. Dưới sự điều hành của Hội đồng giám khảo và Chánh chủ khảo khóa thi, các võ sinh đã thực hiện nghiêm túc các phần thi về kỹ thuật căn bản, quyền, đối luyện và võ đạo.",
    ],
    isSample: false,
  },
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
