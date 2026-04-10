import { formatHistoryDate, formatSignedPoints } from "@/lib/point-utils";
import type { PointHistory } from "@/types/point";

interface PointHistoryListProps {
  histories: PointHistory[];
  onEdit: (historyId: string) => void;
  onDelete: (historyId: string) => void;
}

export function PointHistoryList({
  histories,
  onEdit,
  onDelete,
}: PointHistoryListProps) {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-extrabold text-foreground">포인트 내역</h3>
        <span className="text-xs font-semibold text-on-surface-variant">최근 내역</span>
      </div>

      <div className="space-y-3">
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
                      ? "bg-secondary-container/20 text-secondary"
                      : "bg-tertiary-container/20 text-tertiary"
                  }`}
                >
                  <span className="text-lg">{isPositive ? "+" : "−"}</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">
                    {history.description}
                  </p>
                  <p className="text-xs font-medium text-on-surface-variant">
                    {formatHistoryDate(history.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-lg font-black ${
                    isPositive ? "text-secondary" : "text-tertiary"
                  }`}
                >
                  {formatSignedPoints(history.amount)}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(history.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant"
                    aria-label="내역 수정"
                  >
                    <span className="text-sm">✎</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(history.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant"
                    aria-label="내역 삭제"
                  >
                    <span className="text-sm">🗑</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}