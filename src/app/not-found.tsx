import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="rounded-full bg-[#eff6ff] p-4 text-[#145BD2]">
        <Compass className="h-10 w-10" aria-hidden="true" />
      </div>
      <p className="mt-5 text-base font-bold text-[#a16207]">
        Lỗi 404 — Không tìm thấy trang
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#145BD2] sm:text-4xl">
        Đường dẫn bạn truy cập không tồn tại
      </h1>
      <p className="mt-4 max-w-xl text-lg text-[#334155]">
        Trang thông tin bạn đang tìm có thể đã được di chuyển hoặc đường dẫn chưa
        chính xác. Vui lòng quay lại trang chủ hoặc xem danh sách các lớp học của
        Câu lạc bộ Vovinam Phường Tân Sơn Nhất.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#145BD2] px-6 py-3 text-base font-bold text-white transition hover:bg-[#145BD2]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>
        <Link
          href="/lop-hoc"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-2 border-[#145BD2] bg-white px-6 py-3 text-base font-bold text-[#145BD2] transition hover:bg-[#eff6ff]"
        >
          <span>Xem lớp học & lịch tập</span>
        </Link>
      </div>
    </section>
  );
}
