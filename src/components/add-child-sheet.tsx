interface AddChildSheetProps {
  isOpen: boolean;
  childName: string;
  onChangeChildName: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function AddChildSheet({
  isOpen,
  childName,
  onChangeChildName,
  onClose,
  onSubmit,
}: AddChildSheetProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="자녀 추가 시트 닫기"
        className="fixed inset-0 z-[60] bg-[#2e2f2b]/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="fixed inset-x-0 bottom-0 z-[70] flex justify-center items-end">
        <div className="w-full max-w-lg rounded-t-[40px] bg-surface-container-lowest px-8 pb-12 pt-4 shadow-[0_-12px_48px_-12px_rgba(138,76,0,0.2)]">
          <div className="mb-8 flex justify-center">
            <div className="h-1.5 w-12 rounded-full bg-surface-container-high" />
          </div>

          <header className="mb-10 text-center">
            <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-foreground">
              우리 아이 추가하기
            </h2>
            <p className="font-medium text-on-surface-variant">
              새로운 아이의 이름을 입력해주세요
            </p>
          </header>

          <div className="space-y-10">
            <div className="space-y-3">
              <label
                className="ml-2 text-sm font-bold text-on-surface-variant"
                htmlFor="child-name"
              >
                아이 이름
              </label>
              <div className="relative">
                <input
                  id="child-name"
                  type="text"
                  value={childName}
                  onChange={(event) => onChangeChildName(event.target.value)}
                  placeholder="예: 김민수"
                  className="w-full rounded-2xl border-none bg-surface-container-low px-6 py-5 text-lg font-semibold text-foreground outline-none placeholder:text-outline-variant"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-primary-container/40">
                  <span className="text-2xl">✎</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 py-2">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-secondary-container shadow-lg shadow-secondary-container/20">
                <span className="text-3xl text-on-secondary-container">☺</span>
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-container-high opacity-40">
                <span className="text-3xl text-on-surface-variant">+</span>
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-container-high opacity-40">
                <span className="text-3xl text-on-surface-variant">+</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-surface-container-high px-6 py-5 text-sm font-bold text-on-surface-variant transition-all active:scale-95"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={onSubmit}
                className="flex-1 rounded-full bg-primary-container py-5 text-lg font-extrabold text-[#462400] shadow-[0_8px_24px_-4px_rgba(253,144,0,0.35)] transition-all active:scale-[0.96]"
              >
                추가하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}