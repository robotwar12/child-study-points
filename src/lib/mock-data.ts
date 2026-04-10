import type { Child, PointHistory } from "@/types/point";

export const initialChildren: Child[] = [
  {
    id: "child-minsu",
    name: "김민수",
  },
  {
    id: "child-minji",
    name: "김민지",
  },
  {
    id: "child-seojun",
    name: "김서준",
  },
];

export const initialPointHistories: PointHistory[] = [
  {
    id: "history-1",
    childId: "child-minsu",
    date: "2026-03-29T10:30:00+09:00",
    amount: 500,
    description: "심부름 도와주기",
  },
  {
    id: "history-2",
    childId: "child-minsu",
    date: "2026-03-28T16:15:00+09:00",
    amount: -1200,
    description: "간식 구매",
  },
  {
    id: "history-3",
    childId: "child-minsu",
    date: "2026-03-27T19:00:00+09:00",
    amount: 100,
    description: "문제집 한 장 풀기",
  },
  {
    id: "history-4",
    childId: "child-minji",
    date: "2026-03-29T09:00:00+09:00",
    amount: 700,
    description: "방 정리하기",
  },
  {
    id: "history-5",
    childId: "child-minji",
    date: "2026-03-28T18:20:00+09:00",
    amount: 300,
    description: "독서 30분 달성",
  },
  {
    id: "history-6",
    childId: "child-seojun",
    date: "2026-03-29T08:10:00+09:00",
    amount: 1000,
    description: "강아지 산책 돕기",
  },
  {
    id: "history-7",
    childId: "child-seojun",
    date: "2026-03-27T14:40:00+09:00",
    amount: 200,
    description: "심부름 하기",
  },
];

export const defaultSelectedChildId = initialChildren[0]?.id ?? "";

export const defaultPointFormValues = {
  date: "2026-03-29",
  description: "",
  amount: "",
};