import { formatInputDate } from "@/lib/point-utils";
import type { PointFormMode, PointFormValues } from "@/types/point";

interface PointFormProps {
  formMode: PointFormMode;
  editingHistoryId: string | null;
  formValues: PointFormValues;
  onChangeMode?: (mode: PointFormMode) => void;
  onChangeFormValue: (key: keyof PointFormValues, value: string) => void;
  onSubmit: () => void;
  onCancelEdit: () => void;
}

export function PointForm({
  formMode,
  editingHistoryId,
  formValues,
  onChangeMode,
  onChangeFormValue,
  onSubmit,
  onCancelEdit,
}: PointFormProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-2xl bg-surface-container-low p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
        <div className="rounded-full bg-surface-container-high p-1">
          <div className="flex">
            <button
              type="button"
              onClick={() => onChangeMode?.("earn")}
              className={`flex-1 rounded-full px-4 py-3 text-center transition-all ${
                formMode === "earn"
                  ? "bg-surface-container-lowest font-bold text-foreground shadow-[0_6px_18px_-12px_rgba(138,76,0,0.28)]"
                  : "font-semibold text-on-surface-variant"
              }`}
            >
              적립
            </button>
            <button
              type="button"
              onClick={() => onChangeMode?.("spend")}
              className={`flex-1 rounded-full px-4 py-3 text-center transition-all ${
                formMode === "spend"
                  ? "bg-surface-container-lowest font-bold text-foreground shadow-[0_6px_18px_-12px_rgba(138,76,0,0.28)]"
                  : "font-semibold text-on-surface-variant"
              }`}
            >
              차감
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-2 ml-1 block text-sm font-bold text-on-surface-variant">
              날짜
            </label>
            <div className="relative">
              <input
                readOnly
                value={formatInputDate(formValues.date)}
                className="w-full rounded-2xl border-none bg-surface-container-lowest px-5 py-4 font-semibold text-foreground outline-none"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                📅
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 ml-1 block text-sm font-bold text-on-surface-variant">
              내용
            </label>
            <input
              placeholder="예: 심부름 도와주기"
              value={formValues.description}
              onChange={(event) => onChangeFormValue("description", event.target.value)}
              className="w-full rounded-2xl border-none bg-surface-container-lowest px-5 py-4 font-semibold text-foreground outline-none"
            />
          </div>

          <div>
            <label className="mb-2 ml-1 block text-sm font-bold text-on-surface-variant">
              포인트
            </label>
            <div className="relative flex items-center">
              <input
                type="number"
                placeholder="0"
                value={formValues.amount}
                onChange={(event) => onChangeFormValue("amount", event.target.value)}
                className="w-full rounded-2xl border-none bg-surface-container-lowest px-5 py-5 pr-16 text-4xl font-black text-primary outline-none"
              />
              <span className="absolute right-6 text-2xl font-bold text-primary-dim">
                P
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 ml-1 block text-sm font-bold text-on-surface-variant">
              입력 날짜 변경
            </label>
            <input
              type="date"
              value={formValues.date}
              onChange={(event) => onChangeFormValue("date", event.target.value)}
              className="w-full rounded-2xl border-none bg-surface-container-lowest px-5 py-4 font-semibold text-foreground outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onSubmit}
            className="flex-1 rounded-full bg-primary-container py-5 text-lg font-extrabold text-[#462400] shadow-[0_8px_24px_-4px_rgba(253,144,0,0.3)] transition-all active:scale-95"
          >
            {editingHistoryId ? "수정하기" : "저장하기"}
          </button>
          {editingHistoryId ? (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-full bg-surface-container-high px-5 py-5 text-sm font-bold text-on-surface-variant transition-all active:scale-95"
            >
              취소
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}