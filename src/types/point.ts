export interface Child {
  id: string;
  name: string;
}

export interface PointHistory {
  id: string;
  childId: string;
  date: string;
  amount: number;
  description: string;
}

export interface PointFormValues {
  date: string;
  description: string;
  amount: string;
}

export type PointFormMode = "earn" | "spend";