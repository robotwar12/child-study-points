import type { PointFormMode, PointHistory } from "@/types/point";

export function getChildPointHistories(
  histories: PointHistory[],
  childId: string,
) {
  return histories
    .filter((history) => history.childId === childId)
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
}

export function getTotalPoints(histories: PointHistory[]) {
  return histories.reduce((sum, history) => sum + history.amount, 0);
}

export function formatPoints(amount: number) {
  return new Intl.NumberFormat("ko-KR").format(amount);
}

export function formatSignedPoints(amount: number) {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${formatPoints(amount)} P`;
}

export function formatHistoryDate(date: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatInputDate(date: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function normalizePointAmount(
  amount: number,
  mode: PointFormMode,
) {
  const safeAmount = Math.abs(amount);

  return mode === "earn" ? safeAmount : -safeAmount;
}