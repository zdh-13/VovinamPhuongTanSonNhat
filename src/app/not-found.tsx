import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="rounded-full bg-surface p-4 text-primary">
        <Compass className="h-10 w-10" aria-hidden="true" />
      </div>
      <p className="mt-5 text-base font-bold text-accent-dark">
        Lỗi 404 — Không tìm thấy trang
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-primary sm:text-4xl">
        Đường dẫn bạn truy cập không tồn tại
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Trang thông tin bạn đang tìm có thể đã được di chuyển hoặc đường dẫn chưa
        chính xác. Vui lòng quay lại trang chủ hoặc xem danh sách các lớp học của
        Câu lạc bộ Vovinam Phường Tân Sơn Nhất.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-bold text-white transition hover:bg-primary-dark"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>
        <Link
          href="/lop-hoc"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-2 border-primary bg-background px-6 py-3 text-base font-bold text-primary transition hover:bg-surface"
        >
          <span>Xem lớp học & lịch tập</span>
        </Link>
      </div>
    </section>
  );
}
