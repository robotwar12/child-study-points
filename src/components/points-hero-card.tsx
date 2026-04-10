import Link from "next/link";

import { formatPoints } from "@/lib/point-utils";
import type { Child } from "@/types/point";

interface PointsHeroCardProps {
  child?: Child;
  totalPoints: number;
  onAddChild?: () => void;
}

export function PointsHeroCard({
  child,
  totalPoints,
  onAddChild,
}: PointsHeroCardProps) {
  return (
    <section className="relative">
      <div className="editorial-shadow relative overflow-hidden rounded-2xl bg-surface-container-lowest px-8 pb-9 pt-8">
        <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary-container/10 blur-2xl" />
        <div className="absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-primary-container/5 blur-2xl" />

        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-wider text-on-surface-variant">
              우리 아이
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-foreground">
              {child?.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onAddChild}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-[0_10px_24px_-8px_rgba(138,76,0,0.45)] transition-transform active:scale-95"
            aria-label="자녀 추가"
          >
            <span className="inline-flex h-full w-full items-center justify-center text-xl leading-none">
              +
            </span>
          </button>
        </div>

        <div className="mt-6">
          <span className="text-sm font-semibold text-on-surface-variant">
            보유 포인트
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tight text-primary">
              {formatPoints(totalPoints)}
            </span>
            <span className="text-xl font-bold text-primary-dim">P</span>
          </div>

          {child ? (
            <div className="mt-5">
              <Link
                href={`/child/${child.id}`}
                className="inline-flex min-h-12 items-center rounded-full bg-surface-container-low px-4 py-3 text-sm font-bold text-primary shadow-[0_8px_18px_-12px_rgba(138,76,0,0.3)] transition-all active:scale-95"
              >
                조회 화면 보기
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}