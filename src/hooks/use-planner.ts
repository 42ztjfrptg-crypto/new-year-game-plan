import { useCallback, useEffect, useRef, useState } from "react";
import {
  MOCK_GOALS,
  pickRoast,
  type Category,
  type Goal,
  type Roast,
  type Status,
} from "@/lib/planner";

export type RoastState = { loading: true } | ({ loading: false } & Roast);

/** In-memory planner state seeded with sample goals (resets on reload). */
export function usePlanner() {
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);
  const [roasts, setRoasts] = useState<Record<string, RoastState>>({});
  const attempts = useRef<Record<string, number>>({});
  const nextId = useRef(1);

  const add = useCallback((title: string, category: Category) => {
    const clean = title.trim();
    if (!clean) return;
    const id = `new-${nextId.current++}`;
    setGoals((prev) => [...prev, { id, title: clean, category, status: "idea" }]);
  }, []);

  const setStatus = useCallback((id: string, status: Status) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, status } : g)));
  }, []);

  const remove = useCallback((id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const roast = useCallback((goal: Goal) => {
    const attempt = attempts.current[goal.id] ?? 0;
    attempts.current[goal.id] = attempt + 1;
    setRoasts((prev) => ({ ...prev, [goal.id]: { loading: true } }));
    // Short pause so the screens can show the "thinking" state the AI will need.
    window.setTimeout(() => {
      setRoasts((prev) => ({
        ...prev,
        [goal.id]: { loading: false, ...pickRoast(goal, attempt) },
      }));
    }, 600);
  }, []);

  return { goals, roasts, add, setStatus, remove, roast };
}

/** Whole days until 1 January 2027; null until the browser has measured it. */
export function useDaysToNewYear() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const ms = new Date(2027, 0, 1).getTime() - Date.now();
    setDays(Math.max(0, Math.ceil(ms / 86_400_000)));
  }, []);
  return days;
}
