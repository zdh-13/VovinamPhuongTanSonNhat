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
    <section className="border-b-4 border-[#c99710] bg-[#06214a] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Đường dẫn trang" className="mb-3 flex items-center gap-1.5 text-xs text-slate-300 sm:text-sm">
          <Link href="/" className="hover:text-[#e5b82e] hover:underline">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#e5b82e]" aria-hidden="true" />
          <span className="text-[#e5b82e]">{breadcrumbLabel}</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
