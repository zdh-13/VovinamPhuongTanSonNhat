import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="rounded-full bg-[#0a3678]/10 p-4 text-[#0a3678]">
        <Compass className="h-10 w-10" aria-hidden="true" />
      </div>
      <p className="mt-5 text-sm font-bold uppercase tracking-widest text-[#9a6700]">
        Lỗi 404 — Không tìm thấy trang
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#06214a] sm:text-4xl">
        Đường dẫn bạn truy cập không tồn tại
      </h1>
      <p className="mt-4 max-w-xl text-base text-[#4f5663]">
        Trang thông tin bạn đang tìm có thể đã được di chuyển hoặc đường dẫn chưa
        chính xác. Vui lòng quay lại trang chủ hoặc xem danh sách các lớp học của
        Câu lạc bộ Vovinam Phường Tân Sơn Nhất.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded bg-[#0a3678] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#06214a]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>
        <Link
          href="/lop-hoc"
          className="inline-flex items-center gap-2 rounded border border-[#0a3678] bg-white px-5 py-2.5 text-sm font-bold text-[#0a3678] transition hover:bg-[#eef3fa]"
        >
          <span>Xem lớp học & lịch tập</span>
        </Link>
      </div>
    </section>
  );
}
