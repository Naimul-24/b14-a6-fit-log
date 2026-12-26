"use client";
import { useMemo, useState } from "react";
import { ArrowDownWideNarrow, Search } from "lucide-react";
import type { Workout } from "@/types/workout";
import { WorkoutCard } from "./workout-card";
export function Library({ workouts }: { workouts: Workout[] }) {
  const [sort, setSort] = useState("duration");
  const [search, setSearch] = useState("");
  const list = useMemo(
    () =>
      workouts
        .filter((workout) =>
          `${workout.name} ${workout.categories.join(" ")} ${workout.equipment}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "duration"
            ? a.duration - b.duration
            : sort === "calories"
              ? a.calories - b.calories
              : b.rating - a.rating,
        ),
    [workouts, sort, search],
  );
  return (
    <section id="library" className="library wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow">FIND YOUR NEXT LIFT</p>
          <h2>THE LIBRARY</h2>
          <p className="muted">
            Twelve lifts covering every major muscle group.
          </p>
        </div>
        <div className="filters">
          <label className="search">
            <Search size={16} />
            <input
              aria-label="Search workouts"
              placeholder="Search workouts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label className="sort">
            <ArrowDownWideNarrow size={16} />
            <select
              aria-label="Sort workouts"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="duration">Sort: Duration</option>
              <option value="calories">Sort: Calories</option>
              <option value="rating">Sort: Rating</option>
            </select>
          </label>
        </div>
      </div>
      {list.length ? (
        <div className="work-grid">
          {list.map((workout) => (
            <WorkoutCard key={workout.id} workout={workout} />
          ))}
        </div>
      ) : (
        <p className="empty-inline">No workouts match your search.</p>
      )}
    </section>
  );
}
