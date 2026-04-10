import { formatPoints, getChildPointHistories, getTotalPoints } from "@/lib/point-utils";
import type { Child, PointHistory } from "@/types/point";

interface ChildSelectorProps {
  childList: Child[];
  pointHistories: PointHistory[];
  selectedChildId: string;
  onSelectChild: (childId: string) => void;
}

export function ChildSelector({
  childList,
  pointHistories,
  selectedChildId,
  onSelectChild,
}: ChildSelectorProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-base font-extrabold text-foreground">자녀 선택</h2>
        <span className="text-xs font-semibold text-on-surface-variant">
          {childList.length}명
        </span>
      </div>

      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
        {childList.map((child) => {
          const isSelected = child.id === selectedChildId;
          const childTotalPoints = getTotalPoints(
            getChildPointHistories(pointHistories, child.id),
          );

          return (
            <button
              key={child.id}
              type="button"
              onClick={() => onSelectChild(child.id)}
              className={`min-w-[140px] flex-shrink-0 rounded-2xl p-4 text-left transition-all active:scale-95 ${
                isSelected
                  ? "bg-primary-container text-[#462400] shadow-[0_8px_24px_-4px_rgba(253,144,0,0.28)]"
                  : "bg-surface-container-lowest text-foreground editorial-shadow"
              }`}
            >
              <p className="text-base font-extrabold">{child.name}</p>
              <p
                className={`mt-1 text-sm font-semibold ${
                  isSelected ? "text-[#6b3800]" : "text-on-surface-variant"
                }`}
              >
                {formatPoints(childTotalPoints)} P
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}