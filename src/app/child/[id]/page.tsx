import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/page-header";
import { initialChildren, initialPointHistories } from "@/lib/mock-data";
import {
  formatHistoryDate,
  formatPoints,
  formatSignedPoints,
  getChildPointHistories,
  getTotalPoints,
} from "@/lib/point-utils";

interface ChildPointPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ChildPointPage({ params }: ChildPointPageProps) {
  const { id } = await params;

  const child = initialChildren.find((item) => item.id === id);

  if (!child) {
    notFound();
  }

  const histories = getChildPointHistories(initialPointHistories, child.id);
  const totalPoints = getTotalPoints(histories);

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <PageHeader
        title="내 포인트"
        trailingContent={
          <Link
            href="/"
            className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-surface-container-high px-3 text-sm font-bold text-primary ring-2 ring-primary-container/15 shadow-[0_6px_18px_-8px_rgba(138,76,0,0.2)] transition-all active:scale-95"
          >
            홈
          </Link>
        }
      />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-4 pb-10 pt-20">
        <section className="relative">
          <div className="editorial-shadow relative overflow-hidden rounded-2xl bg-surface-container-lowest px-8 pb-9 pt-8 text-center">
            <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary-container/10 blur-2xl" />

            <p className="text-sm font-semibold tracking-tight text-on-surface-variant">
              {child.name}의 포인트
            </p>
            <div className="mt-3 flex items-end justify-center gap-2">
              <span className="text-6xl font-black tracking-tight text-primary">
                {formatPoints(totalPoints)}
              </span>
              <span className="pb-2 text-2xl font-bold text-primary-dim">P</span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          {histories.length === 0 ? (
            <div className="rounded-2xl bg-surface-container-low p-6 text-center text-sm font-medium text-on-surface-variant">
              아직 포인트 내역이 없어요.
            </div>
          ) : null}

          {histories.map((history) => {
            const isPositive = history.amount > 0;

            return (
              <div
                key={history.id}
                className="editorial-shadow flex items-center justify-between rounded-2xl bg-surface-container-lowest p-5"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      isPositive
                        ? "bg-secondary-container text-secondary"
                        : "bg-tertiary-container/30 text-tertiary"
                    }`}
                  >
                    <span className="text-xl">{isPositive ? "+" : "−"}</span>
                  </div>

                  <div>
                    <p className="text-lg font-bold text-foreground">
                      {history.description}
                    </p>
                    <p className="text-sm text-on-surface-variant">
                      {formatHistoryDate(history.date)}
                    </p>
                  </div>
                </div>

                <div
                  className={`text-right text-xl font-black ${
                    isPositive ? "text-secondary" : "text-tertiary"
                  }`}
                >
                  {formatSignedPoints(history.amount)}
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}