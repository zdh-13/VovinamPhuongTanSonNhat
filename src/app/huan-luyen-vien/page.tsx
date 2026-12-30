import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { instructors } from "@/data/instructors";
import PhoneContactCard from "@/components/PhoneContactCard";

export const metadata: Metadata = {
  title: "Đội ngũ Huấn luyện viên",
  description:
    "Thông tin giới thiệu đội ngũ Huấn luyện viên phụ trách giảng dạy tại CLB Vovinam Phường Tân Sơn Nhất.",
};

export default function InstructorsPage() {
  return (
    <div>
      <PageHeader
        title="Đội ngũ Huấn luyện viên"
        subtitle="Thông tin giới thiệu đội ngũ Huấn luyện viên phụ trách giảng dạy tại CLB."
        breadcrumbLabel="Huấn luyện viên"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {instructors.length === 0 ? (
          <div className="rounded-xl border border-border bg-background p-8 text-center text-base text-muted">
            Thông tin đội ngũ Huấn luyện viên hiện chưa được cập nhật.
          </div>
        ) : (
          <div className="border-y border-border">
            {instructors.map((hlv, index) => (
              <article
                key={hlv.id}
                className="grid gap-5 border-b border-border py-6 last:border-b-0 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-7 sm:py-8"
              >
                <p className="font-display text-sm font-bold tracking-[0.16em] text-accent-dark" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h2 className="text-balance font-display text-xl font-extrabold text-primary sm:text-2xl">
                    {hlv.fullName}
                  </h2>
                  <p className="mt-1.5 text-sm font-bold uppercase tracking-wide text-accent-dark">
                    {hlv.position}
                  </p>

                  {(hlv.experience || hlv.bio) && (
                    <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-muted">
                      {hlv.experience && (
                        <p>
                          <strong className="text-foreground">Lịch phụ trách:</strong>{" "}
                          {hlv.experience}
                        </p>
                      )}
                      {hlv.bio && <p className="leading-relaxed">{hlv.bio}</p>}
                    </div>
                  )}
                </div>

                <div className="sm:pt-1">
                  <Link
                    href="/lop-hoc"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Xem các lớp đang phụ trách</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12">
          <PhoneContactCard />
        </div>
      </div>
    </div>
  );
}
