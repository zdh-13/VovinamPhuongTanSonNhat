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
          <div className="grid gap-6 md:grid-cols-3">
            {instructors.map((hlv) => (
              <article
                key={hlv.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-background p-6 shadow-sm"
              >
                <div>
                  <h2 className="font-display text-lg font-bold whitespace-nowrap text-primary sm:text-xl">
                    {hlv.fullName}
                  </h2>
                  <p className="mt-1.5 text-base font-semibold text-primary">
                    {hlv.position}
                  </p>

                  {(hlv.experience || hlv.bio) && (
                    <div className="mt-4 space-y-3 border-t border-border pt-4 text-base text-muted">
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

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href="/lop-hoc"
                    className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-primary hover:underline"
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
