import { createContext, useContext, useReducer, type ReactNode } from "react";
import { cards, investedRoundUp, purchases } from "@/lib/demo-data";

export type DemoState = {
  multiplier: number;
  skipDays: string[];
  totalInvested: number;
  completed: Record<number, number>;
  cards: typeof cards;
  plan: string;
  portfolio: string;
  mode: "Automated" | "Blend" | "DIY";
  picks: string[];
  age: number;
  retireAt: number;
  monthly: number;
  showPromos: boolean;
  completedLessons: number[];
};

export const initialDemoState: DemoState = {
  multiplier: 1, skipDays: ["Fri"], totalInvested: 1842.6, completed: {}, cards,
  plan: "silver", portfolio: "moderate", mode: "Blend", picks: ["MASSY", "NGL"],
  age: 30, retireAt: 60, monthly: 300, showPromos: true, completedLessons: [0, 1],
};

export function purchaseStatus(state: DemoState, purchase: (typeof purchases)[number]) {
  if (state.completed[purchase.id] !== undefined) return { status: "Invested" as const, amount: state.completed[purchase.id] };
  const amount = investedRoundUp(purchase.amount, state.multiplier);
  if (amount === 0) return { status: "Skipped" as const, amount };
  const last4 = purchase.card.slice(-4);
  const cardActive = state.cards.some((card) => card.last4 === last4 && card.active);
  // Relative labels in the fixed demo ledger represent Wednesday and Tuesday.
  const day = purchase.date === "Today" ? "Wed" : purchase.date === "Yesterday" ? "Tue" : purchase.date;
  if (!cardActive) return { status: "Card paused" as const, amount };
  if (state.skipDays.includes(day)) return { status: "Day paused" as const, amount };
  return { status: "Pending" as const, amount };
}

export function pendingAmount(state: DemoState) {
  return +purchases.reduce((total, purchase) => {
    const result = purchaseStatus(state, purchase);
    return total + (result.status === "Pending" ? result.amount : 0);
  }, 0).toFixed(2);
}

type Action = { type: "update"; changes: Partial<DemoState> } | { type: "invest" };
export function demoReducer(state: DemoState, action: Action): DemoState {
  if (action.type === "update") return { ...state, ...action.changes };
  const amount = pendingAmount(state);
  if (amount === 0) return state;
  const completed = { ...state.completed };
  for (const purchase of purchases) {
    const result = purchaseStatus(state, purchase);
    if (result.status === "Pending") completed[purchase.id] = result.amount;
  }
  return { ...state, completed, totalInvested: +(state.totalInvested + amount).toFixed(2) };
}

const DemoContext = createContext<{
  state: DemoState;
  update: (changes: Partial<DemoState>) => void;
  invest: () => void;
} | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, initialDemoState);
  return <DemoContext.Provider value={{ state, update: (changes) => dispatch({ type: "update", changes }), invest: () => dispatch({ type: "invest" }) }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}