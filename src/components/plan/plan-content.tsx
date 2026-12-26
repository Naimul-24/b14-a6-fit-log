"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  Check,
  Dumbbell,
  X,
} from "lucide-react";
import type { Workout } from "@/types/workout";
import { usePlan } from "@/context/plan-context";
import { Stats } from "@/components/workouts/stats";
export function PlanContent({
  initialTab = "plan",
}: {
  workouts: Workout[];
  initialTab?: "plan" | "saved";
}) {
  const { plan, saved, done, hydrated, remove, mark } = usePlan();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"plan" | "saved">(initialTab);
  const [sort, setSort] = useState("duration");
  useEffect(() => {
    setTab(searchParams.get("tab") === "saved" ? "saved" : initialTab);
  }, [searchParams, initialTab]);
  const current = tab === "plan" ? plan : saved;
  const sorted = useMemo(
    () =>
      [...current].sort((a, b) =>
        sort === "duration"
          ? a.duration - b.duration
          : sort === "calories"
            ? a.calories - b.calories
            : b.rating - a.rating,
      ),
    [current, sort],
  );
  const minutes = plan.reduce((total, workout) => total + workout.duration, 0);
  const calories = plan.reduce((total, workout) => total + workout.calories, 0);
  return (
    <main className="wrap plan-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR TRAINING, TRACKED</p>
        <h1>MY PLAN</h1>
        <p className="muted">
          Cap of five lifts for today. Finish them, then load more.
        </p>
      </div>
      <div className="metrics">
        <div>
          <span>EXERCISES</span>
          <strong>
            {hydrated ? plan.length : "—"}
            <small>/ 5</small>
          </strong>
        </div>
        <div>
          <span>MINUTES</span>
          <strong>{hydrated ? minutes : "—"}</strong>
        </div>
        <div>
          <span>CALORIES</span>
          <strong>{hydrated ? calories : "—"}</strong>
        </div>
      </div>
      <div className="plan-toolbar">
        <div className="tabs">
          <button
            className={tab === "plan" ? "selected" : ""}
            onClick={() => setTab("plan")}
          >
            Today&apos;s Plan <b>{plan.length}</b>
          </button>
          <button
            className={tab === "saved" ? "selected" : ""}
            onClick={() => setTab("saved")}
          >
            Saved <b>{saved.length}</b>
          </button>
        </div>
        <label className="sort">
          <ArrowDownWideNarrow size={16} />
          <select
            aria-label="Sort plan"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="duration">Sort: Duration</option>
            <option value="calories">Sort: Calories</option>
            <option value="rating">Sort: Rating</option>
          </select>
        </label>
      </div>
      {!hydrated ? (
        <div className="loading">
          <span className="spinner" />
          Loading workouts…
        </div>
      ) : !current.length ? (
        <div className="empty-state">
          <Dumbbell size={34} />
          <h2>NOTHING HERE YET</h2>
          <p>
            {tab === "plan"
              ? "Browse the library and add a lift to get today moving."
              : "Save a workout from its detail page to keep it here."}
          </p>
          <Link className="btn primary" href="/#library">
            Go to workouts <ArrowUpRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="plan-list">
          {sorted.map((workout) => (
            <article className="plan-row" key={workout.id}>
              <img src={workout.image} alt={workout.name} loading="lazy" />
              <div className="plan-info">
                <div className="tags">
                  {workout.categories.map((category) => (
                    <span key={category}>{category}</span>
                  ))}
                </div>
                <h3>
                  {workout.name}
                  {done.includes(workout.id) && (
                    <em className="done-label">DONE</em>
                  )}
                </h3>
                <p>{workout.equipment}</p>
                <Stats workout={workout} />
              </div>
              <div className="row-actions">
                <Link
                  href={`/workout/${encodeURIComponent(workout.id)}`}
                  className="small-btn"
                >
                  View Details
                </Link>
                {tab === "plan" && (
                  <button
                    className="small-btn done-btn"
                    onClick={() => mark(workout.id)}
                    disabled={done.includes(workout.id)}
                  >
                    <Check size={14} />{" "}
                    {done.includes(workout.id) ? "Done" : "Mark as Done"}
                  </button>
                )}
                <button
                  className="remove-btn"
                  aria-label={`Remove ${workout.name}`}
                  onClick={() => remove(workout.id, tab)}
                >
                  <X size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
