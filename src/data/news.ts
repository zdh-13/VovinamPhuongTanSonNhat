export type NewsCategory =
  | "Hoạt động CLB"
  | "Thông báo"
  | "Kiến thức Võ đạo"
  | "Sự kiện & Thi đấu";

export interface AchievementItem {
  athleteName: string;
  medal: string;
  eventDetail: string;
  image: string;
  alt: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  achievements?: AchievementItem[];
  gallery?: Array<{
    src: string;
    alt: string;
  }>;
  content: string[];
  isSample: boolean;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "tu-hao-dau-an-dai-hoi-sinh-vien-toan-quoc-lan-thu-vi-nam-2026",
    title:
      "Tự hào dấu ấn tại Giải Đại hội Sinh viên Toàn quốc lần thứ VI năm 2026",
    category: "Sự kiện & Thi đấu",
    publishedAt: "Năm 2026",
    excerpt:
      "Tại Giải Đại hội Sinh viên Toàn quốc lần thứ VI năm 2026, các vận động viên CLB Vovinam Phường Tân Sơn Nhất đã thi đấu bản lĩnh và xuất sắc mang về 3 Huy chương Bạc ở các hạng cân đối kháng.",
    coverImage: "/images/events/dai-hoi-sv-toan-quoc-vi-2026/quy-nhi.jpg",
    coverAlt:
      "VĐV Nguyễn Thuỷ Quý Nhi tại Giải Đại hội Sinh viên Toàn quốc lần thứ VI năm 2026",
    achievements: [
      {
        athleteName: "VĐV Nguyễn Thuỷ Quý Nhi",
        medal: "Huy chương Bạc",
        eventDetail: "Nội dung Đối kháng 60 - 65kg nữ (hệ phong trào)",
        image: "/images/events/dai-hoi-sv-toan-quoc-vi-2026/quy-nhi.jpg",
        alt: "VĐV Nguyễn Thuỷ Quý Nhi – Huy chương Bạc nội dung Đối kháng 60 - 65kg nữ (hệ phong trào)",
      },
      {
        athleteName: "VĐV Phạm Ngọc Vân",
        medal: "Huy chương Bạc",
        eventDetail: "Nội dung Đối kháng 55 - 60kg nữ (Hệ nâng cao)",
        image: "/images/events/dai-hoi-sv-toan-quoc-vi-2026/ngoc-van.jpg",
        alt: "VĐV Phạm Ngọc Vân – Huy chương Bạc nội dung Đối kháng 55 - 60kg nữ (Hệ nâng cao)",
      },
      {
        athleteName: "VĐV Nguyễn Tấn Kỳ",
        medal: "Huy chương Bạc",
        eventDetail: "Nội dung Đối kháng 65 - 70kg nam (hệ phong trào)",
        image: "/images/events/dai-hoi-sv-toan-quoc-vi-2026/tan-ky.jpg",
        alt: "VĐV Nguyễn Tấn Kỳ – Huy chương Bạc nội dung Đối kháng 65 - 70kg nam (hệ phong trào)",
      },
    ],
    content: [
      "Tại Giải Đại hội Sinh viên Toàn quốc lần thứ VI năm 2026, các vận động viên của Câu lạc bộ Vovinam Phường Tân Sơn Nhất đã thi đấu đầy nỗ lực, bản lĩnh và ghi dấu ấn với 3 tấm Huy chương Bạc ở các hạng cân đối kháng.",
      "Xin chúc mừng các vận động viên đã mang về niềm tự hào cho tập thể Câu lạc bộ Vovinam Phường Tân Sơn Nhất, đồng thời tiếp thêm động lực cho phong trào tập luyện và thi đấu Vovinam tại địa phương.",
    ],
    isSample: false,
  },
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
];
