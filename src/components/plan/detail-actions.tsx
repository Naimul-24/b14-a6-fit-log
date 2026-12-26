"use client";
import { Bookmark, Plus } from "lucide-react";
import type { Workout } from "@/types/workout";
import { usePlan } from "@/context/plan-context";
export function DetailActions({ workout }: { workout: Workout }) {
  const { add, save, plan, saved, hydrated } = usePlan();
  const alreadyPlanned = plan.some((item) => item.id === workout.id);
  const alreadySaved = saved.some((item) => item.id === workout.id);
  return (
    <div className="detail-actions">
      <button
        className="btn primary"
        onClick={() => add(workout)}
        disabled={!hydrated || plan.length >= 5 || alreadyPlanned}
      >
        <Plus size={17} />
        {alreadyPlanned ? "Already in today's plan" : "Add to today's plan"}
      </button>
      <button
        className="btn secondary"
        onClick={() => save(workout)}
        disabled={!hydrated || alreadySaved}
      >
        <Bookmark size={17} />
        {alreadySaved ? "Saved for later" : "Save for later"}
      </button>
    </div>
  );
}
