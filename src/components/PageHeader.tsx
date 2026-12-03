import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="bg-martial-grid border-b-4 border-[#c99710] bg-gradient-to-r from-[#041836] via-[#06214a] to-[#0a3678] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <nav
          aria-label="Đường dẫn trang"
          className="mb-3 flex items-center gap-1.5 text-xs text-slate-300 sm:text-sm"
        >
          <Link href="/" className="transition hover:text-[#e5b82e] hover:underline">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#e5b82e]" aria-hidden="true" />
          <span className="font-bold text-[#e5b82e]">{breadcrumbLabel}</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
