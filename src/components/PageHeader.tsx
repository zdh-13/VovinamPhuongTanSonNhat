import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export default function PageHeader({ title, subtitle, breadcrumbLabel }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-primary text-white">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/10 md:block" />
      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Đường dẫn trang" className="mb-5 flex items-center gap-2 text-sm text-blue-100">
          <Link href="/" className="min-h-8 inline-flex items-center transition hover:text-accent hover:underline">Trang chủ</Link>
          <ChevronRight className="h-4 w-4 text-accent" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-accent">{breadcrumbLabel}</span>
        </nav>
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Câu lạc bộ Vovinam · Phường <span className="whitespace-nowrap">Tân Sơn Nhất</span>
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-50 sm:text-lg">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
