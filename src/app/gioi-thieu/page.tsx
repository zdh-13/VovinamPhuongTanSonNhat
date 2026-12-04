import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SafeImage from "@/components/SafeImage";
import { clubConfig, vovinamBeltSystem } from "@/data/club-config";

export const metadata: Metadata = {
  title: "Giới thiệu Vovinam & Câu lạc bộ",
  description:
    "Tìm hiểu lịch sử môn phái Vovinam – Việt Võ Đạo, tinh thần võ học dân tộc và định hướng hoạt động của CLB Vovinam Phường Tân Sơn Nhất.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="Giới thiệu Vovinam & Câu lạc bộ"
        subtitle="Tìm hiểu về lịch sử hình thành môn phái Vovinam – Việt Võ Đạo, hệ thống đẳng cấp đai và mục tiêu rèn luyện tại Phường Tân Sơn Nhất."
        breadcrumbLabel="Giới thiệu"
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* 1. Giới thiệu CLB */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold text-[#145BD2] sm:text-4xl">
              {clubConfig.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#334155]">
              Câu lạc bộ Vovinam Phường Tân Sơn Nhất được xây dựng với mong muốn
              tạo ra một điểm sinh hoạt thể thao – võ thuật lành mạnh, bài bản và
              gần gũi cho người dân tại địa phương.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-[#334155]">
              Hướng đến đối tượng học sinh, sinh viên, người đi làm và các em nhỏ
              từ 4 tuổi trở lên, câu lạc bộ chú trọng truyền đạt kỹ thuật Vovinam
              chuẩn mực kết hợp rèn luyện sức khỏe, phản xạ tự vệ và tác phong
              kỷ luật.
            </p>

            <div className="mt-5 rounded-xl border border-[#145BD2]/20 bg-[#eff6ff] p-4 text-base text-[#0f172a]">
              <p className="font-bold text-[#145BD2]">
                Huấn Luyện Viên Trưởng:{" "}
                <span className="inline-block whitespace-nowrap text-[#0f172a]">
                  Võ sư Tôn Nữ Quỳnh Mai
                </span>
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-base text-[#0f172a]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>
                  Thông tin lớp học, lịch tập và hướng dẫn liên hệ được công khai
                  minh bạch, không yêu cầu tạo tài khoản.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>
                  Phân chia lớp theo nhóm tuổi và thể trạng để đảm bảo an toàn và
                  hiệu quả tiếp thu.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145BD2]" aria-hidden="true" />
                <span>
                  Tôn trọng tuyệt đối quyền riêng tư của phụ huynh và học viên.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-7 text-center shadow-sm">
              <SafeImage
                src="/images/logo.png"
                alt="Logo Câu lạc bộ Vovinam Phường Tân Sơn Nhất"
                width={180}
                height={180}
                className="mx-auto h-44 w-44 object-contain"
              />
              <p className="mt-4 font-display text-xl font-bold text-[#145BD2]">
                {clubConfig.name}
              </p>
              <p className="mt-1 text-base font-semibold text-[#0f172a]">
                Huấn Luyện Viên Trưởng:{" "}
                <span className="inline-block whitespace-nowrap">
                  Võ sư Tôn Nữ Quỳnh Mai
                </span>
              </p>
              <p className="mt-1.5 text-base font-medium text-[#a16207]">
                {clubConfig.tagline}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Lịch sử & Tinh thần Vovinam */}
        <section className="rounded-xl border border-[#e2e8f0] bg-white p-7 sm:p-9">
          <h2 className="font-display text-2xl font-extrabold text-[#145BD2] sm:text-3xl">
            Lịch sử môn phái Vovinam – Việt Võ Đạo (Từ năm 1938)
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#334155]">
            <p>
              Vovinam được cố Võ sư Sáng tổ Nguyễn Lộc nghiên cứu và sáng lập vào
              năm 1938 tại Hà Nội, dựa trên nền tảng võ và vật cổ truyền Việt
              Nam, đồng thời chắt lọc tinh hoa của nhiều môn võ khác trên thế
              giới nhằm phục vụ mục tiêu “Cách mạng tâm thân”.
            </p>
            <p>
              Hệ thống kỹ thuật của Vovinam rất phong phú, bao gồm các bài quyền
              không vũ khí, kỹ thuật khóa gỡ tự vệ, chiến lược đối luyện, binh
              khí truyền thống (côn, kiếm, đao, mã tấu...) và đặc biệt nổi tiếng
              với 21 đòn chân tấn công kẹp cổ đẹp mắt.
            </p>
            <p>
              Ngày nay, Vovinam không chỉ là môn thể thao – võ thuật được giảng
              dạy rộng rãi trong trường học và các câu lạc bộ trên cả nước mà còn
              là Di sản văn hóa phi vật thể quốc gia, lan tỏa tại hàng chục quốc
              gia trên thế giới.
            </p>
          </div>
        </section>

        {/* 3. Hệ thống đẳng cấp đai */}
        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#145BD2] sm:text-3xl">
              Hệ thống đẳng cấp đai trong Vovinam
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Mỗi màu đai thể hiện một chặng đường tu dưỡng kỹ thuật và tâm tính của người môn sinh.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {vovinamBeltSystem.map((belt) => (
              <div
                key={belt.name}
                className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[#145BD2]">
                    {belt.name}
                  </h3>
                  <span
                    className="h-4 w-20 rounded-full"
                    style={{
                      backgroundColor: belt.colorHex,
                      border: belt.borderHex
                        ? `1px solid ${belt.borderHex}`
                        : undefined,
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-sm font-bold text-[#145BD2]">
                  Các cấp bậc: {belt.levels}
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
                  {belt.meaning}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/huan-luyen-vien"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#145BD2] px-6 py-3 text-base font-bold text-white transition hover:bg-[#145BD2]"
            >
              <span>Xem đội ngũ Huấn luyện viên</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/lop-hoc"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-2 border-[#145BD2] bg-white px-6 py-3 text-base font-bold text-[#145BD2] transition hover:bg-[#eff6ff]"
            >
              <span>Xem các lớp học hiện có</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
