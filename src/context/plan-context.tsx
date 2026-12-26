"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Workout } from "@/types/workout";

type PlanContextValue = {
  plan: Workout[];
  saved: Workout[];
  done: string[];
  hydrated: boolean;
  toast: string;
  add: (workout: Workout) => void;
  save: (workout: Workout) => void;
  remove: (id: string, list: "plan" | "saved") => void;
  mark: (id: string) => void;
};
const PlanContext = createContext<PlanContextValue | null>(null);
const STORAGE_KEY = "fitlog:state:v1";
type PersistedState = { plan: Workout[]; saved: Workout[]; done: string[] };

export function PlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<Workout[]>([]);
  const [saved, setSaved] = useState<Workout[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const state = JSON.parse(raw) as Partial<PersistedState>;
        setPlan(Array.isArray(state.plan) ? state.plan : []);
        setSaved(Array.isArray(state.saved) ? state.saved : []);
        setDone(Array.isArray(state.done) ? state.done : []);
      }
    } catch {
      /* Ignore invalid or unavailable browser storage. */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ plan, saved, done } satisfies PersistedState),
      );
    } catch {
      /* Storage may be disabled or full; the in-memory app remains usable. */
    }
  }, [plan, saved, done, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const notify = useCallback((message: string) => setToast(message), []);
  const add = useCallback(
    (workout: Workout) => {
      setPlan((current) => {
        if (current.some((item) => item.id === workout.id)) {
          notify("Already in today's plan");
          return current;
        }
        if (current.length >= 5) {
          notify("Today's plan is full (5 lifts)");
          return current;
        }
        notify("Added to today's plan");
        return [...current, workout];
      });
    },
    [notify],
  );
  const save = useCallback(
    (workout: Workout) => {
      setSaved((current) => {
        if (current.some((item) => item.id === workout.id)) {
          notify("Already saved");
          return current;
        }
        notify("Saved for later");
        return [...current, workout];
      });
    },
    [notify],
  );
  const remove = useCallback(
    (id: string, list: "plan" | "saved") => {
      if (list === "plan")
        setPlan((current) => current.filter((item) => item.id !== id));
      else setSaved((current) => current.filter((item) => item.id !== id));
      notify("Workout removed");
    },
    [notify],
  );
  const mark = useCallback(
    (id: string) => {
      setDone((current) => (current.includes(id) ? current : [...current, id]));
      notify("Workout marked as done");
    },
    [notify],
  );

  const value = useMemo(
    () => ({ plan, saved, done, hydrated, toast, add, save, remove, mark }),
    [plan, saved, done, hydrated, toast, add, save, remove, mark],
  );
  return (
    <PlanContext.Provider value={value}>
      {children}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          ✓ &nbsp;{toast}
        </div>
      )}
    </PlanContext.Provider>
  );
}
export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) throw new Error("usePlan must be used inside PlanProvider");
  return context;
}
