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
    <section className="border-b-4 border-accent bg-primary text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav
          aria-label="Đường dẫn trang"
          className="mb-4 flex items-center gap-2 text-sm text-blue-100"
        >
          <Link href="/" className="transition hover:text-accent hover:underline">
            Trang chủ
          </Link>
          <ChevronRight className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-semibold text-accent">{breadcrumbLabel}</span>
        </nav>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-50">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
